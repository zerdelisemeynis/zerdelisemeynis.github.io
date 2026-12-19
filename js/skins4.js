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
/* ===== ZerDrop Epic / Mythic / Legendary skins ===== */
const puffy=(W,H,top=13,bot=12,step=30,sd=0)=>along(18,W-18,step,(x,i)=>`<circle cx="${f1(x)}" cy="${f1(top+R(i+9+sd)*3)}" r="${f1(top+R(i+sd)*5)}"/>`)+along(18,W-18,step,(x,i)=>`<circle cx="${f1(x)}" cy="${f1(H-bot-R(i+3+sd)*3)}" r="${f1(bot+R(i+40+sd)*5)}"/>`)+`<circle cx="16" cy="${H/2}" r="${f1(H*.34)}"/><circle cx="${W-16}" cy="${H/2}" r="${f1(H*.34)}"/><rect x="10" y="12" width="${W-20}" height="${H-24}"/>`;
const plate=(W,H,u,{r=14,g,id="pl",light={},sh=".2 .2 .3",inner,ir=9,inset=9,ifill,ilit})=>{const o=rr(2,2,W-4,H-4,r),i=rr(inset,inset,W-inset*2,H-inset*2,ir);
 return {o,i,defs:lit(id+u,light)+shadow("s"+u,sh,.45,4,5)+(ilit?lit("i"+id+u,ilit):""),body:`<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="${g}" filter="url(#${id}${u})"/>${ifill?`<path d="${i}" fill="${ifill}"${ilit?` filter="url(#i${id}${u})"`:""}/>`:""}`}};
Object.assign(SK4,{
angel:{pad:"18px 26px 18px 22px",draw(W,H,u){const p=puffy(W,H,11,10,26,5);
 const wing=(m)=>`<g transform="translate(${m<0?4:W-4} ${H/2}) scale(${m} 1)"><g class="k4wg">${[0,1,2,3,4].map(i=>`<path d="M0 ${-4+i*3}C${-10-i*2} ${-14+i*4} ${-18-i*3} ${-20+i*6} ${-22-i*2} ${-26+i*9}C${-14-i*2} ${-18+i*6} ${-8} ${-8+i*3} 0 ${2+i*3}Z" fill="url(#wf${u})" stroke="#cbd5e1" stroke-width=".5"/>`).join("")}</g></g>`;
 return W0(W,H,lit("p"+u,{b:3,ss:3.2,el:60,dk:1.12,sc:.6,se:14,lc:"#fffbeb"})+shadow("s"+u,".9 .75 .3",.45,4,5)+lg("wf"+u,[[0,"#fff"],[1,"#e2e8f0"]],1,1)+lg("hl"+u,[[0,"#fef9c3"],[.5,"#facc15"],[1,"#fef9c3"]],1,0)+blur("bl"+u,2),
 `${wing(-1)}${wing(1)}<g filter="url(#s${u})">${p}</g><g fill="#fffdf5" filter="url(#p${u})">${p}</g>
 <g class="k4bob"><ellipse cx="${W/2}" cy="-4" rx="${f1(Math.min(60,W*.18))}" ry="5" fill="none" stroke="#fde68a" stroke-width="6" opacity=".5" filter="url(#bl${u})"/><ellipse cx="${W/2}" cy="-4" rx="${f1(Math.min(60,W*.18))}" ry="5" fill="none" stroke="url(#hl${u})" stroke-width="2.4"/></g>`)}},
demon:{pad:"20px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:12,g:`url(#dm${u})`,light:{b:1.6,ss:3,el:42,dk:1.2,sc:.25,se:30},sh:".6 0 0"});
 const horn=(x,m)=>`<g transform="translate(${x} 8) scale(${m*1.4} 1.4)"><path d="M-8 6C-9-6-3-16 10-22 2-14 1-6 6 6Z" fill="url(#hn${u})" stroke="#7f1d1d" stroke-width=".6"/><path d="M-5 4C-5-4-1-11 6-17" stroke="#fecaca" stroke-opacity=".6" stroke-width=".8" fill="none"/>${[0,1,2,3].map(i=>`<path d="M${-6+i*1.2} ${2-i*5}l6 -1" stroke="#450a0a" stroke-width=".6" opacity=".6"/>`).join("")}</g>`;
 const runes=along(W*.3,W-30,30,(x,i)=>`<path d="M${f1(x)} ${H-8}l2.5-3 2.5 3m3 0v-3" />`);
 return W0(W,H,P.defs+lg("dm"+u,[[0,"#450a0a"],[.4,"#1c0505"],[1,"#0a0202"]])+lg("hn"+u,[[0,"#7f1d1d"],[.5,"#dc2626"],[1,"#fecaca"]],1,0,0,1)+lit("hb"+u,{b:1,ss:2.6,el:40,dk:1.25,sc:.9,se:24})+glow("g"+u,1.5),
 `${horn(W*.12,1)}${horn(W*.88,-1)}${P.body}<path d="${P.o}" fill="none" stroke="#dc2626" stroke-width="1.4" filter="url(#g${u})"/>
 <g class="k4crk" fill="none" stroke="#ef4444" stroke-width="1.1" stroke-linecap="round" filter="url(#g${u})" opacity=".55">${runes}</g>
 <path class="k4lav" d="M10 ${H-6}Q${W/2} ${H-18} ${W-10} ${H-6}" fill="none" stroke="#ef4444" stroke-width="5" opacity=".4" filter="url(#g${u})"/>`)}},
matrix:{pad:"20px 24px 22px 20px",draw(W,H,u){const o=rr(2,2,W-4,H-4,12),i=rr(10,9,W-20,H-22,14);
 return W0(W,H,lg("bz"+u,[[0,"#d6d3d1"],[.5,"#a8a29e"],[1,"#78716c"]])+lit("bb"+u,{b:1.8,ss:3.4,el:45,dk:1.2,sc:.5,se:16})+shadow("s"+u,"0 .2 0",.5,4,5)+lit("sc"+u,{b:3,ss:-3,el:55,dk:1.05,sc:.2,se:10})+rg("ph"+u,[[0,"#052e16"],[1,"#000"]],.5,.5,.8)+
 `<pattern id="sl${u}" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".45"/></pattern><clipPath id="c${u}"><path d="${i}"/></clipPath>`,
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#bz${u})" filter="url(#bb${u})"/><path d="${i}" fill="url(#ph${u})" filter="url(#sc${u})"/>
 <g clip-path="url(#c${u})"><rect width="${W}" height="${H}" fill="url(#sl${u})"/><rect class="k4scan" x="0" y="0" width="${W}" height="10" fill="#4ade80" opacity=".08"/></g>
 <path d="${i}" fill="none" stroke="#4ade80" stroke-opacity=".35" stroke-width="2"/>
 <circle cx="${W-20}" cy="${H-6.5}" r="1.8" fill="#4ade80" class="k4nf"/><path d="M${W-60} ${H-6.5}h26" stroke="#57534e" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 2"/><text x="20" y="${H-4}" font-size="5.5" font-family="monospace" fill="#57534e" font-weight="700">ZERDELI-OS</text>`)}},
amethyst:{pad:"20px 24px 20px 20px",draw(W,H,u){const t=[],r=[],b=[],l=[];along(8,W-8,10,(x,i)=>{t.push([f1(x),f1(2+R(i)*4)]);return""});along(10,H-10,10,(y,i)=>{r.push([f1(W-2-R(i+5)*4),f1(y)]);return""});along(8,W-8,10,(x,i)=>{b.push([f1(x),f1(H-2-R(i+9)*4)]);return""});b.reverse();along(10,H-10,10,(y,i)=>{l.push([f1(2+R(i+13)*4),f1(y)]);return""});l.reverse();
 const poly="M"+[...t,...r,...b,...l].map(p=>p.join(" ")).join("L")+"Z";
 const teeth=along(14,W-14,9,(x,i)=>{const h=5+R(i+3)*6;return `<path d="M${f1(x-4)} 9L${f1(x)} ${f1(9+h)}L${f1(x+4)} 9Z"/><path d="M${f1(x-4)} ${H-9}L${f1(x)} ${f1(H-9-h)}L${f1(x+4)} ${H-9}Z"/>`})+along(14,H-14,9,(y,i)=>{const h=4+R(i+7)*5;return `<path d="M9 ${f1(y-4)}L${f1(9+h)} ${f1(y)}L9 ${f1(y+4)}Z"/><path d="M${W-9} ${f1(y-4)}L${f1(W-9-h)} ${f1(y)}L${W-9} ${f1(y+4)}Z"/>`});
 return W0(W,H,lg("rk"+u,[[0,"#a8a29e"],[1,"#44403c"]],1,1)+lit("rl"+u,{b:1.2,ss:2.6,el:40,dk:1.25,sc:.3,se:20})+lg("cy"+u,[[0,"#f5f3ff"],[.5,"#c084fc"],[1,"#6b21a8"]],1,1)+lit("cl"+u,{b:.7,ss:2,el:45,dk:1.25,sc:1.6,se:36})+shadow("s"+u,".2 0 .3",.5,4,5)+rg("in"+u,[[0,"#581c87"],[1,"#2e1065"]],.5,.5,.7),
 `<path d="${poly}" filter="url(#s${u})"/><path d="${poly}" fill="url(#rk${u})" filter="url(#rl${u})"/><path d="${rr(8,8,W-16,H-16,10)}" fill="url(#in${u})"/><g fill="url(#cy${u})" filter="url(#cl${u})">${teeth}</g>
 <g class="k4tw" fill="#fff">${star(W*.5,12,3)}${star(W*.8,H-12,2.6)}${star(16,H*.5,2.4)}</g>`)}},
deepsea:{pad:"18px 22px 22px 18px",draw(W,H,u){const o=rr(2,2,W-4,H-4,12),i=rr(7,7,W-14,H-14,8);
 const weed=along(W*.45,W-20,26,(x,i)=>{const h=H*.35+R(i)*H*.25;return `<path class="k4sw" style="transform-origin:${f1(x)}px ${H-10}px;animation-delay:-${i}s" d="M${f1(x)} ${H-10}C${f1(x-6)} ${f1(H-10-h*.4)} ${f1(x+6)} ${f1(H-10-h*.7)} ${f1(x)} ${f1(H-10-h)}" fill="none" stroke="#0d9488" stroke-width="2.6" stroke-linecap="round"/>`});
 return W0(W,H,lg("gl"+u,[[0,"#ccfbf1"],[.5,"#5eead4"],[1,"#0f766e"]],1,1)+lit("gb"+u,{b:1.2,ss:2.6,el:42,dk:1.15,sc:1.4,se:34})+shadow("s"+u,"0 .3 .3",.5,4,5)+lg("wt"+u,[[0,"#0e7490"],[.6,"#083344"],[1,"#042f2e"]])+rg("ray"+u,[[0,"#a5f3fc",.35],[1,"#a5f3fc",0]],.3,0,.8)+`<clipPath id="c${u}"><path d="${i}"/></clipPath>`,
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#gl${u})" filter="url(#gb${u})"/><g clip-path="url(#c${u})"><rect width="${W}" height="${H}" fill="url(#wt${u})"/><rect width="${W}" height="${H}" fill="url(#ray${u})"/>
 <path d="M0 ${H-10}Q${W*.3} ${H-16} ${W*.6} ${H-11}T${W} ${H-12}V${H}H0Z" fill="#a16207" opacity=".55"/>${weed}</g>
 <path d="${i}" fill="none" stroke="#ecfeff" stroke-opacity=".5" stroke-width="1"/><path d="M12 9H${W*.4}" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>`)}},
storm:{pad:"18px 22px 20px 18px",draw(W,H,u){const p=puffy(W,H,12,11,28,11);
 return W0(W,H,lit("p"+u,{b:3.2,ss:3.4,el:52,dk:1.15,sc:.3,se:12})+shadow("s"+u,"0 0 .1",.55,4,6)+glow("g"+u,1.5)+lg("cl"+u,[[0,"#64748b"],[1,"#1e293b"]]),
 `<g filter="url(#s${u})">${p}</g><g fill="url(#cl${u})" filter="url(#p${u})">${p}</g>
 <g class="k4bolt" filter="url(#g${u})"><path d="M${f1(W*.7)} ${H-6}l-7 12h6l-4 11 11-15h-6l4-8Z" fill="#fde047"/></g>
 <g stroke="#93c5fd" stroke-width="1" stroke-linecap="round" opacity=".7">${along(W*.2,W*.6,16,(x,i)=>`<path class="k4rain" style="animation-delay:-${f1(R(i)*.8)}s" d="M${f1(x)} ${H+2}l-2 6"/>`)}</g>`)}},
rainbowg:{pad:"18px 24px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#sv${u})`,light:{b:1.5,ss:3.6,el:40,dk:1.25,sc:1.3,se:28},sh:".3 .3 .4",ifill:`url(#bg${u})`,inset:10,ilit:{b:1.5,ss:-2,el:55,dk:1.04,sc:.1,se:8}});
 const C=["gr","go","gt","ge","gs","ga"],gm=(x,y,s,c)=>`<g transform="translate(${f1(x)} ${f1(y)})"><path d="M-${s} 0-${s/2}-${f1(s*.87)} ${s/2}-${f1(s*.87)} ${s} 0 ${s/2} ${f1(s*.87)}-${s/2} ${f1(s*.87)}Z" fill="url(#${c}${u})" stroke="#e2e8f0" stroke-width="1" filter="url(#eg${u})"/><circle cx="-${f1(s*.35)}" cy="-${f1(s*.35)}" r="${f1(s*.2)}" fill="#fff"/></g>`;
 const cols=[["#fecaca","#dc2626","#7f1d1d"],["#fed7aa","#ea580c","#7c2d12"],["#fef08a","#ca8a04","#713f12"],["#bbf7d0","#16a34a","#14532d"],["#bfdbfe","#2563eb","#1e3a8a"],["#e9d5ff","#9333ea","#581c87"]];
 let gs="";along(22,W-22,26,(x,i)=>{gs+=gm(x,6,3.6,C[i%6])+gm(x,H-6,3.6,C[(i+3)%6]);return""});
 return W0(W,H,P.defs+lg("sv"+u,[[0,"#f8fafc"],[.4,"#94a3b8"],[.7,"#e2e8f0"],[1,"#64748b"]],1,1)+lg("bg"+u,[[0,"#f8fafc"],[1,"#eef2ff"]])+lit("eg"+u,{b:.5,ss:2,el:45,dk:1.2,sc:1.6,se:30})+C.map((c,i)=>lg(c+u,[[0,cols[i][0]],[.5,cols[i][1]],[1,cols[i][2]]],1,1)).join(""),P.body+gs)}},
jade:{pad:"18px 24px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:16,g:`url(#jd${u})`,light:{b:2,ss:3.6,el:45,dk:1.2,sc:1.2,se:30},sh:"0 .25 .15",ifill:`url(#ji${u})`,inset:10,ir:10,ilit:{b:1.6,ss:-2.4,el:55,dk:1.05,sc:.3,se:12}});
 const cloud=(x,y,m)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${m} 1)"><path d="M-10 3C-11-2-6-4-3-1.5-2-6 5-6 5.5-1 9-2 11 2 8.6 4H-8C-10 4-10 3.4-10 3Z" fill="url(#gd${u})" stroke="#854d0e" stroke-width=".5" filter="url(#gb${u})"/><path d="M-5 2C-3 0 0 .4 1 2M3 -1C4-2.6 6-2 6 0" stroke="#854d0e" stroke-width=".5" fill="none"/></g>`;
 return W0(W,H,P.defs+lg("jd"+u,[[0,"#6ee7b7"],[.5,"#047857"],[1,"#064e3b"]],1,1)+lg("ji"+u,[[0,"#065f46"],[1,"#022c22"]])+lg("gd"+u,[[0,"#fef08a"],[.5,"#ca8a04"],[1,"#854d0e"]])+lit("gb"+u,{b:.8,ss:2,el:45,dk:1.25,sc:1.2,se:24}),
 P.body+`<path d="${rr(6,6,W-12,H-12,13)}" fill="none" stroke="#a7f3d0" stroke-opacity=".4" stroke-width=".8"/>${cloud(18,8,1)}${cloud(W-18,8,-1)}${cloud(18,H-8,1)}${cloud(W-18,H-8,-1)}${cloud(W/2,5,1)}`)}},
shooting:{pad:"18px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#ng${u})`,light:{b:1.5,ss:3,el:42,dk:1.2,sc:.6,se:24},sh:".1 .1 .3",ifill:`url(#sk${u})`,inset:7,ir:10});
 return W0(W,H,P.defs+lg("ng"+u,[[0,"#fef08a"],[.5,"#a16207"],[1,"#fde68a"]],1,1)+lg("sk"+u,[[0,"#1e1b4b"],[1,"#0b1026"]])+lg("tl"+u,[[0,"#fff",0],[1,"#fff"]],1,0)+glow("g"+u,1.4),
 P.body+`<g class="k4tw" fill="#fff">${along(20,W-20,40,(x,i)=>star(x,10+R(i)*(H-20),1.4+R(i+3)*1.8))}</g>
 <g class="k4shoot" filter="url(#g${u})"><path d="M${f1(W*.35)} -6L${f1(W*.62)} 6" stroke="url(#tl${u})" stroke-width="2.4" stroke-linecap="round"/><g fill="#fde68a">${star(W*.62,6,5)}</g></g>`)}},
aurora:{pad:"18px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#ic${u})`,light:{b:1.4,ss:3,el:40,dk:1.15,sc:1.4,se:34},sh:"0 .2 .3",ifill:"#020617",inset:7,ir:10});
 const band=(c,y,a,d)=>`<path class="k4aur" style="animation-delay:-${d}s" d="M0 ${f1(y)}C${f1(W*.25)} ${f1(y-a)} ${f1(W*.5)} ${f1(y+a)} ${f1(W*.75)} ${f1(y-a*.6)}S${W} ${f1(y)} ${W} ${f1(y)}" fill="none" stroke="${c}" stroke-width="${f1(H*.22)}" opacity=".5" filter="url(#bl${u})"/>`;
 return W0(W,H,P.defs+lg("ic"+u,[[0,"#ecfeff"],[.5,"#67e8f9"],[1,"#0e7490"]],1,1)+blur("bl"+u,6)+`<clipPath id="c${u}"><path d="${P.i}"/></clipPath>`,
 P.body+`<g clip-path="url(#c${u})">${band("#4ade80",H*.35,10,0)}${band("#22d3ee",H*.5,8,2)}${band("#a855f7",H*.3,12,4)}<g class="k4tw" fill="#fff">${along(20,W-20,46,(x,i)=>star(x,10+R(i)*(H*.5),1.2+R(i)*1.2))}</g></g>`)}},
royal:{pad:"20px 26px 20px 20px",draw(W,H,u){const o=rr(4,4,W-8,H-8,16);
 const btn=along(30,W-30,36,(x,i)=>`<circle cx="${f1(x)}" cy="${f1(i%2?H*.3:H*.7)}" r="2.2" fill="url(#gd${u})"/>`);
 const tas=(x,y,m)=>`<g transform="translate(${x} ${y}) scale(${m} 1)"><circle r="3.4" fill="url(#gd${u})" filter="url(#gb${u})"/><path d="M-2.4 2L-3.6 13M-1 2.6-1.4 14M1 2.6 1.4 14M2.4 2 3.6 13" stroke="#ca8a04" stroke-width="1.1" stroke-linecap="round"/><rect x="-3.4" y="4" width="6.8" height="2.4" rx="1" fill="url(#gd${u})"/></g>`;
 return W0(W,H,lg("vl"+u,[[0,"#7e22ce"],[.5,"#4c1d95"],[1,"#2e1065"]])+lit("cu"+u,{b:4,ss:5,el:50,dk:1.25,sc:.5,se:14})+lg("gd"+u,[[0,"#fef08a"],[.5,"#ca8a04"],[1,"#854d0e"]],1,1)+lit("gb"+u,{b:.9,ss:2.4,el:42,dk:1.3,sc:1.3,se:24})+shadow("s"+u,".2 0 .3",.55,4,6),
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#vl${u})" filter="url(#cu${u})"/>
 <path d="${o}" fill="none" stroke="url(#gd${u})" stroke-width="3.2" stroke-dasharray="3 1.4" filter="url(#gb${u})"/>${btn}
 ${tas(8,8,1)}${tas(W-8,8,-1)}`)}},
plasma:{pad:"18px 24px 18px 20px",draw(W,H,u){const o=rr(2,4,W-4,H-8,(H-8)/2),i=rr(6,8,W-12,H-16,(H-16)/2);
 const arc=k=>{let d=`M${f1(W*.5)} ${H/2}`;along(W*.5,W-H/2,14,(x,j)=>{d+=`L${f1(x)} ${f1(H/2+(R(j*3+k)-.5)*(H-30))}`;return""});return d};
 return W0(W,H,lg("gt"+u,[[0,"#f5f3ff"],[.5,"#a78bfa"],[1,"#4c1d95"]],0,1)+lit("gb"+u,{b:2,ss:4,el:45,dk:1.1,sc:1.6,se:40})+shadow("s"+u,".3 .1 .6",.5,5,5)+rg("pc"+u,[[0,"#3b0764"],[1,"#0c0a1d"]],.5,.5,.7)+glow("g"+u,1.6),
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#gt${u})" filter="url(#gb${u})"/><path d="${i}" fill="url(#pc${u})"/>
 <g fill="none" stroke-linecap="round" filter="url(#g${u})" opacity=".45"><path class="k4arc" d="${arc(1)}" stroke="#e879f9" stroke-width="1.2"/><path class="k4arc b" d="${arc(5)}" stroke="#22d3ee" stroke-width="1"/></g>
 <path d="M${H/2} 9H${W-H/2}" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>
 ${[[6,H/2],[W-6,H/2]].map(([x,y])=>`<rect x="${x-4}" y="${y-8}" width="8" height="16" rx="2" fill="#94a3b8" stroke="#475569" stroke-width=".6"/>`).join("")}`)}},
galaxy:{pad:"18px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#rm${u})`,light:{b:1.4,ss:3,el:42,dk:1.25,sc:1,se:28},sh:".2 .05 .3",ifill:"#030014",inset:7,ir:10});
 const cx=W*.72,cy=H/2;let arms="";for(let a=0;a<2;a++){let d="";for(let t=0;t<60;t++){const th=t*.12+a*Math.PI,r=2+t*.9;d+=(t?"L":"M")+f1(cx+r*Math.cos(th))+" "+f1(cy+r*Math.sin(th)*.45)}arms+=`<path d="${d}" fill="none" stroke="${a?"#a78bfa":"#f0abfc"}" stroke-width="6" opacity=".35" filter="url(#bl${u})"/>`}
 return W0(W,H,P.defs+lg("rm"+u,[[0,"#c4b5fd"],[.5,"#4c1d95"],[1,"#a78bfa"]],1,1)+blur("bl"+u,2.4)+rg("cr"+u,[[0,"#fff"],[.3,"#fde68a",.8],[1,"#f0abfc",0]])+`<clipPath id="c${u}"><path d="${P.i}"/></clipPath>`,
 P.body+`<g clip-path="url(#c${u})"><g class="k4gal" style="transform-origin:${f1(cx)}px ${f1(cy)}px">${arms}</g><circle cx="${f1(cx)}" cy="${cy}" r="12" fill="url(#cr${u})"/><g class="k4tw" fill="#fff">${along(16,W-16,22,(x,i)=>star(x,10+R(i)*(H-20),.8+R(i)*1.4))}</g></g>`)}},
frostking:{pad:"26px 22px 18px 18px",draw(W,H,u){const body=rr(3,10,W-6,H-13,10);
 const sp=along(10,W-10,12,(x,i)=>{const mid=Math.abs(x-W/2)<W*.18,h=8+R(i)*8+(mid?10:0),w=mid?6:5;return `<path d="M${f1(x-w)} 14L${f1(x-1)} ${f1(14-h)}L${f1(x)} ${f1(13.6-h)}L${f1(x+w)} 14Z"/>`});
 return W0(W,H,lg("ib"+u,[[0,"#ecfeff"],[.4,"#67e8f9"],[1,"#155e75"]])+lg("ic"+u,[[0,"#ecfeff"],[.4,"#67e8f9"],[1,"#0e7490"]],0,0,0,1)+lit("gs"+u,{b:1.8,ss:4,el:40,dk:1.1,sc:1.4,se:34})+lit("sp"+u,{b:.8,ss:2.4,el:45,dk:1.15,sc:1.6,se:36})+shadow("s"+u,"0 .3 .5",.5,4,5),
 `<g fill="url(#ic${u})" filter="url(#sp${u})">${sp}</g><path d="${body}" filter="url(#s${u})"/><path d="${body}" fill="url(#ib${u})" filter="url(#gs${u})"/><path d="${rr(9,16,W-18,H-25,6)}" fill="#082f49" opacity=".7"/>
 <g class="k4tw" fill="#fff">${star(W/2,-6,4.4)}${star(W*.3,2,3)}${star(W*.75,0,3)}</g>`)}},
sun:{pad:"22px 24px 22px 22px",draw(W,H,u){const o=rr(10,10,W-20,H-20,(H-20)/2.4);
 let rays="";const per=2*(W+H);along(0,per,9,(s,i)=>{let x,y,nx,ny;if(s<W){x=s;y=10;nx=0;ny=-1}else if(s<W+H){x=W-10;y=s-W;nx=1;ny=0}else if(s<2*W+H){x=W-(s-W-H);y=H-10;nx=0;ny=1}else{x=10;y=H-(s-2*W-H);nx=-1;ny=0}
  if(x<14||x>W-14||y<14||y>H-14)return"";const l=i%2?6:11;rays+=`<path d="M${f1(x-ny*3)} ${f1(y+nx*3)}L${f1(x+nx*l)} ${f1(y+ny*l)}L${f1(x+ny*3)} ${f1(y-nx*3)}Z"/>`;return""});
 return W0(W,H,lg("sg"+u,[[0,"#fef9c3"],[.5,"#fde047"],[1,"#f59e0b"]])+lg("ry"+u,[[0,"#fde047"],[1,"#ea580c"]],1,1)+lit("sb"+u,{b:3,ss:4,el:50,dk:1.1,sc:1,se:20,lc:"#fffbeb"})+glow("g"+u,2)+shadow("s"+u,".9 .5 0",.45,5,5),
 `<g class="k4ray" style="transform-origin:${W/2}px ${H/2}px"><g fill="url(#ry${u})" filter="url(#g${u})">${rays}</g></g><path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#sg${u})" filter="url(#sb${u})"/>
 <path d="${rr(16,16,W-32,H-32,(H-32)/2.4)}" fill="#fffbeb" opacity=".55"/>`)}},
pearl:{pad:"20px 26px 20px 20px",draw(W,H,u){const P=plate(W,H,u,{r:18,g:`url(#nc${u})`,light:{b:2.4,ss:3.6,el:50,dk:1.1,sc:1.2,se:26},sh:".5 .4 .5",ifill:`url(#ni${u})`,inset:11,ir:12,ilit:{b:2,ss:-2,el:55,dk:1.04,sc:.3,se:12}});
 const pr=along(18,W-18,13,x=>`<circle cx="${f1(x)}" cy="6" r="4"/><circle cx="${f1(x)}" cy="${H-6}" r="4"/>`)+along(18,H-18,13,y=>`<circle cx="6" cy="${f1(y)}" r="4"/><circle cx="${W-6}" cy="${f1(y)}" r="4"/>`);
 return W0(W,H,P.defs+lg("nc"+u,[[0,"#f9a8d4"],[.3,"#a5b4fc"],[.6,"#5eead4"],[1,"#f0abfc"]],1,1)+lg("ni"+u,[[0,"#fff7fb"],[.5,"#f5f3ff"],[1,"#ecfeff"]],1,1)+rg("pl"+u,[[0,"#fff"],[.45,"#fdf2f8"],[.8,"#e2e8f0"],[1,"#a5b4fc"]],.35,.3,.75)+shadow("ps"+u,".4 .4 .5",.4,1,1.2),
 P.body+`<g fill="#000" filter="url(#ps${u})">${pr}</g><g fill="url(#pl${u})">${pr}</g>`)}},
holo:{pad:"18px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#hf${u})`,light:{b:1.4,ss:3,el:40,dk:1.1,sc:1.6,se:40},sh:".4 .2 .6"});
 return W0(W,H,P.defs+`<linearGradient id="hf${u}" x1="0" y1="0" x2="1" y2="1" spreadMethod="reflect"><stop offset="0" stop-color="#f0abfc"/><stop offset=".2" stop-color="#93c5fd"/><stop offset=".4" stop-color="#86efac"/><stop offset=".6" stop-color="#fde68a"/><stop offset=".8" stop-color="#fda4af"/><stop offset="1" stop-color="#c4b5fd"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;.5 .5;0 0" dur="8s" repeatCount="indefinite"/></linearGradient>`+lg("ws"+u,[[0,"#fff",.75],[1,"#fff",.35]]),
 P.body+`<path d="${rr(8,8,W-16,H-16,9)}" fill="url(#ws${u})"/><g fill="none" stroke="#fff" stroke-opacity=".6">${along(14,W-14,7,x=>`<path d="M${f1(x)} 3v3M${f1(x)} ${H-3}v-3" stroke-width=".6"/>`)}</g>
 <g transform="translate(${W-34} ${H-15})"><rect width="26" height="10" rx="2" fill="url(#hf${u})" stroke="#fff" stroke-width=".6"/><text x="13" y="7.2" font-size="5" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" fill="#fff">ZERDROP</text></g>`)}},
void:{pad:"18px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#vd${u})`,light:{b:1.4,ss:2.6,el:40,dk:1.1,sc:.6,se:30},sh:"0 0 0",ifill:"#000",inset:6,ir:10});
 return W0(W,H,P.defs+lg("vd"+u,[[0,"#44403c"],[.5,"#0c0a09"],[1,"#292524"]],1,1)+lg("ad"+u,[[0,"#c2410c",0],[.2,"#fb923c"],[.5,"#fff7ed"],[.8,"#f97316"],[1,"#c2410c",0]],1,0)+blur("bl"+u,2)+glow("g"+u,1.4)+`<clipPath id="c${u}"><path d="${P.i}"/></clipPath>`,
 P.body+`<g clip-path="url(#c${u})"><g class="k4tw" fill="#fff" opacity=".8">${along(20,W-20,26,(x,i)=>star(x,8+R(i)*(H-16),.8+R(i)*1.2))}</g>
 <ellipse cx="${f1(W*.7)}" cy="${H/2}" rx="${f1(Math.min(W*.22,90))}" ry="7" fill="none" stroke="url(#ad${u})" stroke-width="5" filter="url(#bl${u})"/><ellipse cx="${f1(W*.7)}" cy="${H/2}" rx="${f1(Math.min(W*.22,90))}" ry="7" fill="none" stroke="url(#ad${u})" stroke-width="1.4"/>
 <circle cx="${f1(W*.7)}" cy="${H/2}" r="11" fill="#000" stroke="#fde68a" stroke-width="1" filter="url(#g${u})"/><path d="M${f1(W*.7-13)} ${H/2-1}A13 12 0 0 1 ${f1(W*.7+13)} ${H/2-1}" fill="none" stroke="#fdba74" stroke-width="1.6" filter="url(#g${u})"/></g>
 <path d="${P.o}" fill="none" stroke="#f97316" stroke-opacity=".45" stroke-width="1"/>`)}},
cyber:{pad:"18px 24px 18px 18px",draw(W,H,u){const c=12,o=`M${c} 2H${W*.4}l4 4H${W-c}L${W-2} ${c}V${H-c}L${W-c} ${H-2}H${W*.6}l-4-4H${c}L2 ${H-c}V${c}Z`;
 return W0(W,H,lg("cp"+u,[[0,"#1e1b4b"],[1,"#09090b"]],1,1)+lit("cb"+u,{b:1.2,ss:2.4,el:42,dk:1.4,sc:.8,se:30})+shadow("s"+u,"0 .6 .8",.45,5,4)+glow("g"+u,1.4)+`<pattern id="hz${u}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#facc15"/></pattern>`,
 `<path d="${o}" filter="url(#s${u})"/><path d="${o}" fill="url(#cp${u})" filter="url(#cb${u})"/>
 <path d="${o}" fill="none" stroke="#22d3ee" stroke-width="1.4" filter="url(#g${u})"/><rect x="${W-58}" y="${H-7}" width="36" height="3.4" fill="url(#hz${u})"/>
 <g stroke="#f0abfc" stroke-width="1.6" fill="none" filter="url(#g${u})"><path d="M8 18V8h10M${W-8} ${H-18}V${H-8}h-10"/></g>
 <path class="k4scanx" d="M10 ${H/2}H${W*.3}" stroke="#22d3ee" stroke-width="1" opacity=".6"/><text x="${W*.42}" y="9.4" font-size="4.6" font-family="monospace" fill="#22d3ee">SYS.ONLINE ▮</text>`)}},
nova:{pad:"18px 22px 18px 18px",draw(W,H,u){const P=plate(W,H,u,{r:14,g:`url(#cg${u})`,light:{b:1.3,ss:3,el:40,dk:1.15,sc:1.6,se:36},sh:".2 .3 .7",ifill:`url(#bg${u})`,inset:7,ir:10});
 let rays="";for(let i=0;i<14;i++){const a=(i/14)*Math.PI*2;rays+=`<path d="M42 ${H/2}L${f1(42+Math.cos(a)*W)} ${f1(H/2+Math.sin(a)*W)}" stroke="#bfdbfe" stroke-width="${i%2?1:2.4}" opacity="${i%2?.25:.4}"/>`}
 return W0(W,H,P.defs+lg("cg"+u,[[0,"#e0f2fe"],[.5,"#93c5fd"],[1,"#c4b5fd"]],1,1)+lg("bg"+u,[[0,"#172554"],[1,"#020617"]])+rg("cr"+u,[[0,"#fff"],[.3,"#bfdbfe",.6],[1,"#60a5fa",0]])+`<clipPath id="c${u}"><path d="${P.i}"/></clipPath>`,
 P.body+`<g clip-path="url(#c${u})"><g class="k4ray" style="transform-origin:42px ${H/2}px">${rays}</g><circle class="k4nova" cx="42" cy="${H/2}" r="40" fill="url(#cr${u})"/></g>`)}}
});

const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(es=>{for(const e of es)paint(e.target)}):null;
function paint(li){const S=SK4[li.dataset.k4];if(!S)return;const W=Math.round(li.offsetWidth),H=Math.round(li.offsetHeight);if(!W||!H)return;const key=W+"x"+H;if(li.dataset.k4s===key)return;li.dataset.k4s=key;
 let el=li.querySelector(":scope>.sk4");if(!el){el=document.createElement("i");el.className="sk4";li.prepend(el)}el.innerHTML=S.draw(W,H,++U)}
export function mountSkins(root=document){root.querySelectorAll("li[data-k4]").forEach(li=>{paint(li);ro&&ro.observe(li)})}
globalThis.SK4=SK4;
