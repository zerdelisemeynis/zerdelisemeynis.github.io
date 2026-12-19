/* Skins v4 — every rating row is a themed 3D object.
   Each skin draws an SVG at the real size of its row (re-drawn on resize), so puffs, rocks, icicles and
   flames are placed for that width. Volume comes from SVG lighting filters (bevel, puffy light, gloss). */
const R=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const lg=(id,st,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:""}/>`).join("")}</radialGradient>`;
const lit=(id,{b=2.2,ss=4,az=225,el=48,dk=1.22,sc=.9,se=20,lc="#fff"}={})=>`<filter id="${id}" x="-4%" y="-8%" width="108%" height="116%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="b"/>
<feDiffuseLighting in="b" surfaceScale="${ss}" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="${az}" elevation="${el}"/></feDiffuseLighting>
<feSpecularLighting in="b" surfaceScale="${ss}" specularConstant="${sc}" specularExponent="${se}" lighting-color="${lc}" result="s"><feDistantLight azimuth="${az}" elevation="${el+8}"/></feSpecularLighting>
<feComposite in="d" in2="SourceGraphic" operator="arithmetic" k1="${dk}" result="m"/>
<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
<feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3="1" result="o"/>
<feComposite in="o" in2="SourceAlpha" operator="in"/></filter>`;
const glow=(id,sd=1)=>`<filter id="${id}" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="${sd}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const blur=(id,sd)=>`<filter id="${id}" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
const shadow=(id,c="0 0 0",a=.35,sd=3,dy=4)=>{const [r,g,b]=c.split(" ");return `<filter id="${id}" x="-10%" y="-20%" width="120%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="${sd}"/><feOffset dy="${dy}"/><feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${a} 0"/></filter>`};
const rr=(x,y,w,h,r)=>`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
const along=(a,b,step,f)=>{const n=Math.max(1,Math.round((b-a)/step)),s=(b-a)/n;let o="";for(let i=0;i<=n;i++)o+=f(a+i*s,i,n);return o};
const f1=v=>+(+v).toFixed(1);
let U=0;
const W0=(W,H,defs,body)=>`<svg class="sk4s" viewBox="-6 -14 ${W+12} ${H+28}" width="${W+12}" height="${H+28}" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
const star=(x,y,s)=>`<path d="M${f1(x)} ${f1(y-s)}Q${f1(x+s*.18)} ${f1(y-s*.18)} ${f1(x+s)} ${f1(y)}Q${f1(x+s*.18)} ${f1(y+s*.18)} ${f1(x)} ${f1(y+s)}Q${f1(x-s*.18)} ${f1(y+s*.18)} ${f1(x-s)} ${f1(y)}Q${f1(x-s*.18)} ${f1(y-s*.18)} ${f1(x)} ${f1(y-s)}Z"/>`;

export const SK4={
sky:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const top=along(18,W-18,30,(x,i)=>`<circle cx="${f1(x)}" cy="${f1(12+R(i+9)*3)}" r="${f1(13+R(i)*5)}"/>`);
 const bot=along(18,W-18,30,(x,i)=>`<circle cx="${f1(x)}" cy="${f1(H-11-R(i+3)*3)}" r="${f1(12+R(i+40)*5)}"/>`);
 const p=top+bot+`<circle cx="16" cy="${H/2}" r="${f1(H*.34)}"/><circle cx="${W-16}" cy="${H/2}" r="${f1(H*.34)}"/><rect x="10" y="12" width="${W-20}" height="${H-24}"/>`;
 const mini=(x,y,s,c)=>`<g class="${c}"><g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><g filter="url(#p${u})" fill="#fff"><circle cx="0" cy="0" r="7"/><circle cx="9" cy="-4" r="8.5"/><circle cx="18" cy="1" r="6"/><rect x="-6" y="0" width="28" height="7" rx="3.5"/></g></g></g>`;
 return W0(W,H,lit("p"+u,{b:3.4,ss:3.6,el:58,dk:1.16,sc:.5,se:12})+shadow("s"+u,".38 .62 .96",.5,4,5)+rg("su"+u,[[0,"#fef9c3"],[.6,"#fde047"],[1,"#f59e0b"]]),
 `<g filter="url(#s${u})">${p}</g><g fill="#fff" filter="url(#p${u})">${p}</g>
 <g class="k4sun" style="transform-origin:${W-30}px 0px"><circle cx="${W-30}" cy="0" r="9" fill="url(#su${u})"/>${[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<path d="M${f1(W-30+12*c)} ${f1(12*s)}L${f1(W-30+15.5*c)} ${f1(15.5*s)}" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>`}).join("")}</g>
 ${mini(W-58,4,.9,"k4bob")}${mini(4,-4,.75,"k4bob2")}${mini(W*.55,H+1,.6,"k4bob")}`)}},
lava:{pad:"18px 22px 20px 18px",draw(W,H,u){
 const t=[],r=[],b=[],l=[];along(8,W-8,9,(x,i)=>{t.push([f1(x),f1(3+R(i)*5)]);return""});along(10,H-10,10,(y,i)=>{r.push([f1(W-2-R(i+50)*5),f1(y)]);return""});
 along(8,W-8,9,(x,i)=>{b.push([f1(x),f1(H-3-R(i+90)*5)]);return""});b.reverse();along(10,H-10,10,(y,i)=>{l.push([f1(2+R(i+130)*5),f1(y)]);return""});l.reverse();
 const poly="M"+[...t,...r,...b,...l].map(p=>p.join(" ")).join("L")+"Z";
 let cr="";for(let i=0;i<5;i++){let x=W*(.12+.19*i)+R(i)*20,y=5,d=`M${f1(x)} ${y}`;for(let j=0;j<4;j++){x+=(R(i*7+j)-.5)*24;y+=H/5+R(i+j)*6;d+=`L${f1(x)} ${f1(Math.min(y,H-16))}`}cr+=`<path d="${d}"/>`}
 const pool=`M8 ${H-16}`+along(8,W-26,18,(x,i)=>`Q${f1(x+9)} ${f1(H-21-R(i+7)*5)} ${f1(x+18)} ${f1(H-15)}`)+`L${W-8} ${H-5}L8 ${H-5}Z`;
 const rocks=along(30,W-30,46,(x,i)=>{const y=7+R(i+3)*4,s=5+R(i)*4;return `<path d="M${f1(x-s)} ${f1(y+s*.6)}L${f1(x-s*.4)} ${f1(y-s*.2)}L${f1(x+s*.7)} ${f1(y)}L${f1(x+s)} ${f1(y+s*.7)}Z" fill="#2a2522" opacity=".9"/>`});
 return W0(W,H,lg("lr"+u,[[0,"#3f3a36"],[.35,"#1f1b18"],[1,"#0f0d0b"]])+lg("lv"+u,[[0,"#fef08a"],[.4,"#f97316"],[1,"#b91c1c"]])+lit("rk"+u,{b:1.3,ss:3,el:40,dk:1.2,sc:.12,se:40})+glow("g"+u,1.4)+shadow("s"+u,".5 .1 0",.55,4,5)+
 `<filter id="n${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.2 .9"/><feComposite in2="SourceGraphic" operator="in"/></filter>`,
 `<path d="${poly}" filter="url(#s${u})"/><path d="${poly}" fill="url(#lr${u})" filter="url(#rk${u})"/><path d="${poly}" fill="#000" opacity=".35" filter="url(#n${u})"/>${rocks}
 <g class="k4crk" fill="none" stroke="#fb923c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" filter="url(#g${u})">${cr}</g>
 <path class="k4lav" d="${pool}" fill="url(#lv${u})" filter="url(#g${u})"/>
 ${[.3,.62,.85].map((p,i)=>`<path class="k4drip" style="animation-delay:-${i}s" d="M${f1(W*p)} ${H-6}c-2 4-3 7-1.4 9 1.6 1.8 4 .6 3.6-2-.3-2-1.2-4-2.2-7Z" fill="url(#lv${u})"/>`).join("")}`)}},
ice:{pad:"22px 22px 22px 18px",draw(W,H,u){
 const body=rr(3,8,W-6,H-16,10);
 const snow=along(10,W-10,16,(x,i)=>`<circle cx="${f1(x)}" cy="${f1(8+R(i)*2)}" r="${f1(6+R(i+4)*4)}"/>`)+`<rect x="4" y="6" width="${W-8}" height="7" rx="3"/>`;
 const ic=along(14,W-14,11,(x,i)=>{const h=5+R(i+20)*13,w=2.4+R(i)*2;return `<path d="M${f1(x-w)} ${H-9}L${f1(x)} ${f1(H-9+h)}L${f1(x+w)} ${H-9}Z"/>`});
 return W0(W,H,lg("ib"+u,[[0,"#f0f9ff"],[.45,"#bae6fd"],[1,"#7dd3fc"]])+lg("ic"+u,[[0,"#e0f2fe"],[1,"#38bdf8",.65]])+lit("gs"+u,{b:2,ss:4,el:40,dk:1.12,sc:1.3,se:30})+lit("sn"+u,{b:2,ss:3,el:60,dk:1.1,sc:.5,se:10})+shadow("s"+u,".2 .5 .8",.45,4,5),
 `<path d="${body}" filter="url(#s${u})"/><path d="${body}" fill="url(#ib${u})" filter="url(#gs${u})"/>
 <path d="M14 ${f1(H*.35)}L${f1(W*.2)} 14M22 ${f1(H*.6)}L${f1(W*.32)} 16M${W-20} ${H-14}L${f1(W*.82)} ${f1(H*.4)}" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>
 <g fill="url(#ic${u})" filter="url(#gs${u})">${ic}</g><g fill="#fff" filter="url(#sn${u})">${snow}</g>
 <g class="k4tw" fill="#fff">${[[W*.4,H*.3,4],[W*.7,H*.65,3.4],[W-26,16,4.4]].map(([x,y,s])=>star(x,y,s)).join("")}</g>`)}},
gold:{pad:"18px 24px 18px 18px",draw(W,H,u){
 const o=rr(2,2,W-4,H-4,14),i=rr(11,11,W-22,H-22,8);
 const dots=along(22,W-22,10,x=>`<circle cx="${f1(x)}" cy="6.5" r="1"/><circle cx="${f1(x)}" cy="${H-6.5}" r="1"/>`);
 const ros=[[8,8],[W-8,8],[8,H-8],[W-8,H-8]].map(([x,y])=>`<g transform="translate(${x} ${y})"><g filter="url(#gb${u})" fill="url(#gd${u})">${[0,60,120,180,240,300].map(a=>`<ellipse rx="2.6" ry="4.6" transform="rotate(${a}) translate(0 -3)"/>`).join("")}</g><circle r="2.6" fill="url(#rb${u})"/><circle cx="-.8" cy="-.8" r=".8" fill="#fff"/></g>`).join("");
 return W0(W,H,lg("gd"+u,[[0,"#fef08a"],[.22,"#eab308"],[.45,"#a16207"],[.7,"#facc15"],[1,"#854d0e"]],1,1)+lg("cr"+u,[[0,"#fffbeb"],[1,"#fef3c7"]])+rg("rb"+u,[[0,"#fda4af"],[.5,"#e11d48"],[1,"#881337"]],.35,.35,.7)+lit("gb"+u,{b:1.6,ss:4,el:40,dk:1.3,sc:1.3,se:22,lc:"#fffbeb"})+lit("gi"+u,{b:1.6,ss:-2.4,el:50,dk:1.04,sc:.15,se:8})+shadow("s"+u,".45 .25 0",.45,4,5)+
 `<linearGradient id="sh${u}" x1="0" x2="1"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;-1 0;1 0" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></linearGradient>`,
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#gd${u})" filter="url(#gb${u})"/><path d="${o}" fill="url(#sh${u})" opacity=".6"/><path d="${rr(7,7,W-14,H-14,10)}" fill="none" stroke="#854d0e" stroke-opacity=".5" stroke-width=".8"/>
 <path d="${i}" fill="url(#cr${u})" filter="url(#gi${u})"/><g fill="#fef3c7" opacity=".9">${dots}</g>${ros}`)}},
emerald:{pad:"18px 24px 18px 18px",draw(W,H,u){
 const o=rr(2,2,W-4,H-4,15),i=rr(10,10,W-20,H-20,10);
 const g=(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)})"><path d="M-${s} 0-${s/2}-${f1(s*.87)} ${s/2}-${f1(s*.87)} ${s} 0 ${s/2} ${f1(s*.87)}-${s/2} ${f1(s*.87)}Z" fill="url(#em${u})" stroke="url(#gd${u})" stroke-width="${f1(s*.35)}" filter="url(#eg${u})"/><path d="M-${f1(s*.5)}-${f1(s*.45)}-${f1(s*.15)}-${f1(s*.6)}" stroke="#fff" stroke-width="${f1(s*.22)}" stroke-linecap="round"/></g>`;
 return W0(W,H,lg("gd"+u,[[0,"#fef08a"],[.3,"#ca8a04"],[.55,"#713f12"],[.8,"#facc15"],[1,"#a16207"]],1,1)+lg("vv"+u,[[0,"#047857"],[1,"#022c22"]])+lg("em"+u,[[0,"#a7f3d0"],[.45,"#059669"],[1,"#022c22"]],1,1)+lit("gb"+u,{b:1.6,ss:3.6,el:42,dk:1.3,sc:1.2,se:24,lc:"#fffbeb"})+lit("vi"+u,{b:2,ss:-2.4,el:55,dk:1.05,sc:.05,se:8})+lit("eg"+u,{b:.6,ss:2,el:45,dk:1.2,sc:1.6,se:30})+shadow("s"+u,"0 .2 .1",.5,4,5),
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#gd${u})" filter="url(#gb${u})"/><path d="${i}" fill="url(#vv${u})" filter="url(#vi${u})"/>
 <path d="${i}" fill="none" stroke="#fef08a" stroke-opacity=".6" stroke-width=".6"/>
 <g fill="#fef9c3" opacity=".75">${along(26,W-26,9,x=>`<circle cx="${f1(x)}" cy="6" r=".7"/><circle cx="${f1(x)}" cy="${H-6}" r=".7"/>`)}</g>
 ${g(9,9,4.4)}${g(W-9,9,4.4)}${g(9,H-9,4.4)}${g(W-9,H-9,4.4)}${g(W/2,5.6,3.4)}${g(W/2,H-5.6,3.4)}`)}},
sakura:{pad:"18px 22px 18px 18px",draw(W,H,u){
 let d="M14 4";along(14,W-14,8,(x,i)=>{d+=`L${f1(x)} ${f1(3+R(i)*1.6)}`;return""});d+=`Q${W-3} 4 ${W-3} 16`;along(16,H-16,8,(y,i)=>{d+=`L${f1(W-3-R(i+30)*1.6)} ${f1(y)}`;return""});d+=`Q${W-3} ${H-3} ${W-14} ${H-3}`;
 along(14,W-14,8,(x,i)=>{d+=`L${f1(W-x)} ${f1(H-3-R(i+60)*1.6)}`;return""});d+=`Q3 ${H-3} 3 ${H-16}`;along(16,H-16,8,(y,i)=>{d+=`L${f1(3+R(i+90)*1.6)} ${f1(H-y)}`;return""});d+="Q3 4 14 4Z";
 const fl=(x,y,z,i)=>`<g class="k4sw" style="animation-delay:-${i*.6}s;transform-origin:${f1(x)}px ${f1(y)}px"><g transform="translate(${f1(x)} ${f1(y)}) rotate(${i*23})">${[0,72,144,216,288].map(r=>`<path transform="rotate(${r})" d="M0 0C-${f1(z*.62)} -${f1(z*.4)} -${f1(z*.55)} -${z} 0 -${f1(z*1.12)}C${f1(z*.55)} -${z} ${f1(z*.62)} -${f1(z*.4)} 0 0Z" fill="url(#pt${u})" stroke="#f9a8d4" stroke-width=".3"/>`).join("")}<circle r="${f1(z*.28)}" fill="#fde68a"/>${[0,72,144,216,288].map(r=>`<circle transform="rotate(${r+36})" cx="0" cy="-${f1(z*.42)}" r=".45" fill="#d97706"/>`).join("")}</g></g>`;
 const bx=Math.min(W*.55,240);
 return W0(W,H,lg("wp"+u,[[0,"#fffafc"],[1,"#fce7f3"]])+rg("pt"+u,[[0,"#fff"],[.55,"#fce7f3"],[1,"#f472b6"]],.5,.95,.95)+lg("br"+u,[[0,"#57210b"],[1,"#a16207"]],1,0)+lit("ps"+u,{b:2.6,ss:2.6,el:55,dk:1.12,sc:.35,se:10})+shadow("s"+u,".6 .2 .4",.35,4,5)+
 `<filter id="n${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03 .6" numOctaves="2" seed="2"/><feColorMatrix values="0 0 0 0 .95 0 0 0 0 .55 0 0 0 0 .72 0 0 0 1.4 -.55"/><feComposite in2="SourceGraphic" operator="in"/></filter>`,
 `<path d="${d}" filter="url(#s${u})"/><path d="${d}" fill="url(#wp${u})" filter="url(#ps${u})"/><path d="${d}" fill="#000" filter="url(#n${u})" opacity=".5"/>
 <path d="${rr(8,8,W-16,H-16,10)}" fill="none" stroke="#f9a8d4" stroke-width=".8" stroke-dasharray="3 2.4"/>
 <path d="M-4 14C${f1(bx*.25)} 6 ${f1(bx*.55)} 1 ${f1(bx)} -4" fill="none" stroke="url(#br${u})" stroke-width="3.2" stroke-linecap="round"/><path d="M${f1(bx*.4)} 4l6-8M${f1(bx*.72)} 0l5 7" stroke="#7c2d12" stroke-width="1.6" stroke-linecap="round"/>
 ${[[bx*.1,11,6],[bx*.3,6,5],[bx*.44,-3,4.4],[bx*.56,2,6.6],[bx*.8,4,4.6],[bx*.95,-5,5.4]].map(([x,y,z],i)=>fl(x,y,z,i)).join("")}
 ${fl(W-14,H-6,4,7)}${fl(W-26,H-2,3,8)}`)}},
mint:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const b=rr(3,3,W-6,H-6,Math.min(24,H/2-4));
 const lf=(x,y,r,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})"><path d="M0 0C6-6 18-8 28-3 18 4 6 4 0 0Z" fill="url(#lf${u})"/><path d="M0 0C9-2 18-3 27-3" stroke="#fff" stroke-opacity=".55" stroke-width=".7" fill="none"/>${[6,12,18].map(t=>`<path d="M${t} -.8L${t+3} -3.6M${t} -.6L${t+3} 1.6" stroke="#14532d" stroke-opacity=".35" stroke-width=".5"/>`).join("")}</g>`;
 return W0(W,H,lg("mg"+u,[[0,"#ecfdf5"],[.5,"#a7f3d0"],[1,"#6ee7b7"]])+lg("lf"+u,[[0,"#86efac"],[1,"#15803d"]],1,1)+lit("gg"+u,{b:3,ss:4,el:50,dk:1.1,sc:1.3,se:32})+shadow("s"+u,".05 .5 .3",.4,4,5)+rg("dw"+u,[[0,"#fff"],[.6,"#ecfdf5",.6],[1,"#6ee7b7",.4]],.35,.35,.7),
 `<path d="${b}" filter="url(#s${u})"/><path d="${b}" fill="url(#mg${u})" filter="url(#gg${u})"/>
 <path d="M${Math.min(24,H/2)} 9H${W-30}" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/><path d="M${W-22} 9h4" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
 ${[[W*.45,H*.72,2.4],[W*.62,H*.3,1.6],[W*.78,H*.74,2]].map(([x,y,r])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="url(#dw${u})" stroke="#fff" stroke-opacity=".7" stroke-width=".4"/>`).join("")}
 <g class="k4sw" style="transform-origin:${W-6}px ${H-4}px">${lf(W-6,H-4,-160,.9)}${lf(W-6,H-4,-122,.75)}</g><g class="k4sw" style="animation-delay:-2s;transform-origin:4px 4px">${lf(4,4,22,.7)}${lf(4,4,62,.55)}</g>`)}},
sunset:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const b=rr(3,3,W-6,H-6,16),sx=W*.72;
 const hill=(y0,amp,c,s)=>{let d=`M${f1(W*.35)} ${H}`;along(W*.35,W,22,(x,i)=>{d+=`L${f1(x)} ${f1(y0-R(i+s)*amp)}`;return""});return `<path d="${d}L${W} ${H}Z" fill="${c}"/>`};
 return W0(W,H,lg("sk"+u,[[0,"#fef3c7"],[.45,"#fdba74"],[.75,"#fb7185"],[1,"#a855f7"]])+rg("su"+u,[[0,"#fffbeb"],[.5,"#fde047"],[1,"#f97316"]])+lit("sb"+u,{b:2.4,ss:3,el:50,dk:1.12,sc:.6,se:16})+shadow("s"+u,".7 .3 .2",.4,4,5)+
 `<clipPath id="c${u}"><path d="${b}"/></clipPath><linearGradient id="fd${u}" x1="0" x2="1"><stop offset=".32" stop-color="#fff7ed"/><stop offset=".62" stop-color="#fff7ed" stop-opacity="0"/></linearGradient>`,
 `<path d="${b}" filter="url(#s${u})"/><g clip-path="url(#c${u})"><rect width="${W}" height="${H}" fill="url(#sk${u})"/>
 <circle cx="${f1(sx)}" cy="${f1(H*.58)}" r="${f1(H*.2)}" fill="url(#su${u})"/><circle cx="${f1(sx)}" cy="${f1(H*.58)}" r="${f1(H*.34)}" fill="#fde047" opacity=".25"/>
 ${hill(H*.7,10,"#9d174d",3)}${hill(H*.8,8,"#701a75",9)}<rect y="${f1(H*.82)}" width="${W}" height="${f1(H*.2)}" fill="#6b21a8" opacity=".85"/>
 ${[0,1,2,3].map(i=>`<path d="M${f1(sx-16+i*3)} ${f1(H*.86+i*3)}H${f1(sx+16-i*3)}" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round" opacity="${.8-i*.15}"/>`).join("")}
 <rect width="${W}" height="${H}" fill="url(#fd${u})"/></g>
 <path d="${b}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2.4" filter="url(#sb${u})"/><path d="${b}" fill="none" stroke="#fb923c" stroke-opacity=".6" stroke-width=".8"/>
 <g class="k4fly" fill="none" stroke="#4c0519" stroke-width="1.1" stroke-linecap="round"><path d="M${f1(W*.55)} ${f1(H*.22)}l3 2.2 3-2.2"/><path d="M${f1(W*.6)} ${f1(H*.3)}l2.2 1.6 2.2-1.6"/></g>`)}},
neon:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const o=rr(2,2,W-4,H-4,12),i=rr(8,8,W-16,H-16,8),t=rr(13,13,W-26,H-26,6);
 return W0(W,H,lg("mt"+u,[[0,"#cbd5e1"],[.45,"#334155"],[1,"#64748b"]],1,1)+lit("mb"+u,{b:1.2,ss:2.6,el:42,dk:1.45,sc:1.2,se:26})+blur("bl"+u,2.6)+shadow("s"+u,".1 .7 .9",.45,5,4)+rg("sc"+u,[[0,"#f1f5f9"],[1,"#475569"]],.35,.35,.7),
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#mt${u})" filter="url(#mb${u})"/><path d="${i}" fill="#0b1026"/>
 <path class="k4nf" d="${t}" fill="none" stroke="#22d3ee" stroke-width="5" opacity=".6" filter="url(#bl${u})"/><path class="k4nf" d="${t}" fill="none" stroke="#a5f3fc" stroke-width="1.6"/>
 ${[[W*.25,13],[W*.75,13],[W*.25,H-13],[W*.75,H-13]].map(([x,y])=>`<rect x="${f1(x-3)}" y="${y-2}" width="6" height="4" rx="1" fill="#475569"/>`).join("")}
 ${[[6,6],[W-6,6],[6,H-6],[W-6,H-6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="url(#sc${u})"/><path d="M${x-1.4} ${y-1}L${x+1.4} ${y+1}" stroke="#1e293b" stroke-width=".7"/>`).join("")}`)}},
rgb:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const c=10,o=`M${c} 2H${W-c}L${W-2} ${c}V${H-c}L${W-c} ${H-2}H${c}L2 ${H-c}V${c}Z`,i=`M${c+4} 7H${W-c-4}L${W-7} ${c+4}V${H-c-4}L${W-c-4} ${H-7}H${c+4}L7 ${H-c-4}V${c+4}Z`;
 return W0(W,H,lg("cb"+u,[[0,"#52525b"],[.5,"#18181b"],[1,"#09090b"]],1,1)+lit("pb"+u,{b:1.3,ss:2.6,el:42,dk:1.5,sc:1,se:28})+shadow("s"+u,".4 .4 1",.5,5,4)+
 `<linearGradient id="rg${u}" x1="0" x2="1" spreadMethod="repeat"><stop offset="0" stop-color="#ef4444"/><stop offset=".2" stop-color="#f59e0b"/><stop offset=".4" stop-color="#22c55e"/><stop offset=".6" stop-color="#06b6d4"/><stop offset=".8" stop-color="#6366f1"/><stop offset="1" stop-color="#ef4444"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1 0" dur="3s" repeatCount="indefinite"/></linearGradient><pattern id="cf${u}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#111113"/><rect width="3" height="3" fill="#1c1c20"/><rect x="3" y="3" width="3" height="3" fill="#1c1c20"/></pattern>`+blur("bl"+u,2),
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#cb${u})" filter="url(#pb${u})"/><path d="${i}" fill="url(#cf${u})"/>
 <path d="${i}" fill="none" stroke="url(#rg${u})" stroke-width="3.4" filter="url(#bl${u})"/><path d="${i}" fill="none" stroke="url(#rg${u})" stroke-width="1.3"/>
 <path d="M${f1(W*.35)} 4.4H${f1(W*.65)}" stroke="#71717a" stroke-width="1" stroke-dasharray="4 2"/>`)}},
diamond:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const o=rr(2,2,W-4,H-4,10);let f="";along(2,W-20,18,(x,i)=>{f+=`<path d="M${f1(x)} 2L${f1(x+9)} 9L${f1(x+18)} 2Z" fill="${i%2?"#fff":"#e0e7ff"}"/><path d="M${f1(x)} ${H-2}L${f1(x+9)} ${H-9}L${f1(x+18)} ${H-2}Z" fill="${i%2?"#fce7f3":"#fff"}"/>`;return""});
 return W0(W,H,lg("dg"+u,[[0,"#f8fafc"],[.4,"#c7d2fe"],[.7,"#f5d0fe"],[1,"#bae6fd"]],1,1)+lg("dc"+u,[[0,"#fff"],[1,"#f1f5f9"]])+lit("db"+u,{b:1.2,ss:3,el:38,dk:1.12,sc:1.6,se:36})+shadow("s"+u,".4 .4 .9",.35,4,5)+
 `<linearGradient id="pr${u}" x1="0" x2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#a5b4fc" stop-opacity=".35"/><stop offset=".5" stop-color="#f9a8d4" stop-opacity=".35"/><stop offset=".58" stop-color="#fde68a" stop-opacity=".35"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-.8 0;.8 0;-.8 0" dur="7s" repeatCount="indefinite"/></linearGradient>`,
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#dg${u})" filter="url(#db${u})"/><g opacity=".6">${f}</g>
 <path d="M2 9V${H-9}L9 ${H/2}Z" fill="#fff" opacity=".5"/><path d="M${W-2} 9V${H-9}L${W-9} ${H/2}Z" fill="#c7d2fe" opacity=".5"/>
 <path d="${rr(9,9,W-18,H-18,5)}" fill="url(#dc${u})"/><path d="${rr(9,9,W-18,H-18,5)}" fill="url(#pr${u})"/><path d="${rr(9,9,W-18,H-18,5)}" fill="none" stroke="#fff" stroke-width="1"/>
 <g class="k4tw" fill="#fff">${star(W-14,6,4)}${star(14,H-5,3)}</g>`)}},
cosmos:{pad:"18px 22px 18px 18px",draw(W,H,u){
 const o=rr(2,2,W-4,H-4,14),i=rr(9,9,W-18,H-18,9);
 return W0(W,H,lg("hl"+u,[[0,"#e2e8f0"],[.45,"#64748b"],[1,"#1e293b"]],1,1)+lit("hb"+u,{b:1.3,ss:3,el:44,dk:1.35,sc:1.1,se:26})+shadow("s"+u,".3 .2 .7",.5,5,5)+rg("rv"+u,[[0,"#f8fafc"],[1,"#64748b"]],.35,.35,.7)+lit("wi"+u,{b:2,ss:-2.6,el:50,dk:1.1,sc:.3,se:10}),
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#hl${u})" filter="url(#hb${u})"/>
 <path d="M${f1(W*.3)} 2V9M${f1(W*.7)} 2V9M${f1(W*.3)} ${H-2}V${H-9}M${f1(W*.7)} ${H-2}V${H-9}" stroke="#334155" stroke-width=".8"/>
 <g>${along(16,W-16,14,x=>`<circle cx="${f1(x)}" cy="5.4" r="1.3" fill="url(#rv${u})"/><circle cx="${f1(x)}" cy="${H-5.4}" r="1.3" fill="url(#rv${u})"/>`)}<circle cx="5.4" cy="${H/2}" r="1.3" fill="url(#rv${u})"/><circle cx="${W-5.4}" cy="${H/2}" r="1.3" fill="url(#rv${u})"/></g>
 <path d="${i}" fill="#0f0a2e" filter="url(#wi${u})"/><path d="${i}" fill="none" stroke="#a78bfa" stroke-opacity=".7" stroke-width="1"/>`)}},
phoenix:{pad:"24px 22px 18px 18px",draw(W,H,u){
 const o=rr(3,10,W-6,H-13,12);
 const fl=along(10,W-10,13,(x,i)=>{const h=10+R(i)*12+(Math.abs(x-W*.3)<W*.2?6:0),w=6+R(i+5)*3;return `<path class="k4fl" style="animation-delay:-${f1(R(i+9)*1.2)}s" d="M${f1(x-w)} 14C${f1(x-w-1)} 8 ${f1(x-2)} ${f1(14-h*.5)} ${f1(x)} ${f1(14-h)}C${f1(x+1)} ${f1(14-h*.55)} ${f1(x+w)} ${f1(14-h*.35)} ${f1(x+w)} 14Z" fill="url(#fl${u})"/>`});
 return W0(W,H,lg("ob"+u,[[0,"#2a2420"],[.3,"#140f0c"],[1,"#070504"]])+lg("fl"+u,[[0,"#fef08a"],[.35,"#fb923c"],[.75,"#dc2626"],[1,"#7f1d1d"]],0,0,0,1)+lit("obf"+u,{b:1.8,ss:3,el:45,dk:1.15,sc:.15,se:40})+glow("g"+u,1.6)+shadow("s"+u,".8 .25 0",.55,5,4),
 `<g filter="url(#g${u})">${fl}</g><path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#ob${u})" filter="url(#obf${u})"/>
 <path d="${o}" fill="none" stroke="#f97316" stroke-width="1.4" opacity=".85" filter="url(#g${u})"/>
 <path d="M10 ${H-6}C${f1(W*.3)} ${H-14} ${f1(W*.6)} ${H-8} ${W-10} ${H-12}" fill="none" stroke="#f97316" stroke-opacity=".35" stroke-width="6" filter="url(#g${u})"/>`)}}
};
const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(es=>{for(const e of es)paint(e.target)}):null;
function paint(li){const S=SK4[li.dataset.k4];if(!S)return;const W=Math.round(li.offsetWidth),H=Math.round(li.offsetHeight);if(!W||!H)return;const key=W+"x"+H;if(li.dataset.k4s===key)return;li.dataset.k4s=key;
 let el=li.querySelector(":scope>.sk4");if(!el){el=document.createElement("i");el.className="sk4";li.prepend(el)}el.innerHTML=S.draw(W,H,++U)}
export function mountSkins(root=document){root.querySelectorAll("li[data-k4]").forEach(li=>{paint(li);ro&&ro.observe(li)})}
globalThis.SK4=SK4;
