/* Shop v2: richly detailed frames (fx2), name styles (nx2) and avatar effects (ax2). Pure markup builders, no app state. */
export const G2DEFS=`<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<linearGradient id="g2leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcfce7"/><stop offset=".45" stop-color="#4ade80"/><stop offset="1" stop-color="#15803d"/></linearGradient>
<linearGradient id="g2gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#fcd34d"/><stop offset=".65" stop-color="#d97706"/><stop offset="1" stop-color="#78350f"/></linearGradient>
<linearGradient id="g2goldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#92400e"/><stop offset=".3" stop-color="#fde68a"/><stop offset=".55" stop-color="#f59e0b"/><stop offset=".8" stop-color="#fef3c7"/><stop offset="1" stop-color="#92400e"/></linearGradient>
<radialGradient id="g2ruby" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe4e6"/><stop offset=".35" stop-color="#f43f5e"/><stop offset="1" stop-color="#4c0519"/></radialGradient>
<radialGradient id="g2emer" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d1fae5"/><stop offset=".4" stop-color="#10b981"/><stop offset="1" stop-color="#022c22"/></radialGradient>
<linearGradient id="g2dia" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#e0f2fe"/><stop offset=".55" stop-color="#bae6fd"/><stop offset=".75" stop-color="#fbcfe8"/><stop offset="1" stop-color="#e0e7ff"/></linearGradient>
<linearGradient id="g2ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f9ff"/><stop offset=".5" stop-color="#bae6fd"/><stop offset="1" stop-color="#38bdf8" stop-opacity=".85"/></linearGradient>
<radialGradient id="g2cloud" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f1f5f9"/><stop offset="1" stop-color="#cbd5e1"/></radialGradient>
<radialGradient id="g2sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbeb"/><stop offset=".45" stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></radialGradient>
<linearGradient id="g2fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#991b1b"/><stop offset=".35" stop-color="#ef4444"/><stop offset=".65" stop-color="#f97316"/><stop offset=".9" stop-color="#facc15"/><stop offset="1" stop-color="#fff7c2"/></linearGradient>
<linearGradient id="g2feather" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff7c2"/><stop offset=".35" stop-color="#facc15"/><stop offset=".7" stop-color="#f97316"/><stop offset="1" stop-color="#b91c1c"/></linearGradient>
<radialGradient id="g2pl1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fef3c7"/><stop offset=".45" stop-color="#fb923c"/><stop offset="1" stop-color="#7c2d12"/></radialGradient>
<radialGradient id="g2pl2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e0f2fe"/><stop offset=".45" stop-color="#60a5fa"/><stop offset="1" stop-color="#1e3a8a"/></radialGradient>
<linearGradient id="g2ring" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fde68a" stop-opacity=".2"/><stop offset=".5" stop-color="#fef3c7"/><stop offset="1" stop-color="#fde68a" stop-opacity=".2"/></linearGradient>
<linearGradient id="g2candy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fecdd3"/><stop offset=".5" stop-color="#f43f5e"/><stop offset="1" stop-color="#9f1239"/></linearGradient>
<linearGradient id="g2mint" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d1fae5"/><stop offset=".5" stop-color="#34d399"/><stop offset="1" stop-color="#047857"/></linearGradient>
<radialGradient id="g2disk" cx=".5" cy=".5" r=".5"><stop offset=".42" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset=".6" stop-color="#f0abfc"/><stop offset=".78" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95" stop-opacity="0"/></radialGradient>
<linearGradient id="g2plat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#e2e8f0"/><stop offset=".6" stop-color="#94a3b8"/><stop offset="1" stop-color="#f1f5f9"/></linearGradient>
</defs></svg>`;
const S=(cls,vb,body,st="")=>`<svg class="z2o ${cls}" viewBox="${vb}" aria-hidden="true"${st?` style="${st}"`:""}>${body}</svg>`;
/* ---- reusable ornaments ---- */
const leafSprig=S("lf","0 0 60 40",`<path d="M2 36C14 30 26 22 40 10" stroke="#15803d" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<g class="lv l1"><path d="M14 30C10 20 16 12 24 10C24 20 20 27 14 30Z" fill="url(#g2leaf)"/><path d="M14 30C17 23 20 16 24 10" stroke="#166534" stroke-width=".6" fill="none"/></g>
<g class="lv l2"><path d="M26 22C30 12 40 8 48 10C44 18 36 23 26 22Z" fill="url(#g2leaf)"/><path d="M26 22C33 17 40 13 48 10" stroke="#166534" stroke-width=".6" fill="none"/></g>
<g class="lv l3"><path d="M38 12C38 5 44 1 52 2C50 8 45 12 38 12Z" fill="url(#g2leaf)"/></g><circle class="dew" cx="22" cy="15" r="1.6" fill="#fff"/>`);
const cloud=c=>S("cl "+c,"0 0 40 20",`<path d="M8 18C2 18 2 11 8 10C8 4 17 3 19 8C21 3 30 3 31 9C38 9 38 18 32 18Z" fill="url(#g2cloud)"/><path d="M10 11C11 8 14 7 16 8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>`);
const sun=S("sn","0 0 40 40",`<g class="rays">${Array.from({length:12},(_,i)=>`<path d="M20 1L21.4 8H18.6Z" fill="#fde047" transform="rotate(${i*30} 20 20)"/>`).join("")}</g><circle cx="20" cy="20" r="9" fill="url(#g2sun)"/><circle cx="17" cy="17" r="2.5" fill="#fff" opacity=".7"/>`);
const bird=c=>S("bd "+c,"0 0 20 10",`<path class="w" d="M1 6Q5 1 10 6Q15 1 19 6" stroke="#4c1d95" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
const clip=c=>S("nc "+c,"0 0 14 14",`<rect x="1" y="3" width="12" height="8" rx="2" fill="#1e293b"/><rect x="3" y="5" width="8" height="1.2" rx=".6" fill="#475569"/><circle cx="7" cy="9" r=".9" fill="#64748b"/>`);
const candy=c=>S("cd "+c,"0 0 34 16",`<path d="M2 3L10 8L2 13Z" fill="url(#g2candy)"/><path d="M32 3L24 8L32 13Z" fill="url(#g2candy)"/><circle cx="17" cy="8" r="7.5" fill="#fff"/><path d="M11 4.5Q17 9 13 14M15 1.5Q21 7 18 15M20 1.4Q25 6 23.5 12" stroke="#f43f5e" stroke-width="2" fill="none"/><circle cx="17" cy="8" r="7.5" fill="none" stroke="#be123c" stroke-width=".8"/><ellipse cx="14.5" cy="5" rx="2.6" ry="1.4" fill="#fff" opacity=".85"/>`);
const icicles=S("ic","0 0 300 26",Array.from({length:14},(_,i)=>{const x=8+i*21+(i%3)*3,h=8+((i*7)%5)*3.4,w=5+(i%2)*2;return`<path d="M${x} 0L${x+w} 0L${x+w/2+.4} ${h}Z" fill="url(#g2ice)"/><path d="M${x+1.2} 1L${x+w/2} ${h-2}" stroke="#fff" stroke-width=".8" opacity=".9"/>`}).join("")+`<circle class="drip" cx="${8+5*21+3+3}" cy="12" r="1.6" fill="#7dd3fc"/>`,"preserveAspectRatio:none");
const flake=c=>S("fk "+c,"0 0 24 24",`<g stroke="#fff" stroke-width="1.6" stroke-linecap="round">${[0,60,120].map(a=>`<g transform="rotate(${a} 12 12)"><path d="M12 2V22"/><path d="M12 5L9.5 3M12 5L14.5 3M12 19L9.5 21M12 19L14.5 21"/></g>`).join("")}</g><circle cx="12" cy="12" r="2" fill="#bae6fd"/>`);
const gem=(c,big)=>S("gm "+c,"0 0 20 20",`<path d="M10 0.8L13.5 2.2 17.8 6.5 19.2 10 17.8 13.5 13.5 17.8 10 19.2 6.5 17.8 2.2 13.5 0.8 10 2.2 6.5 6.5 2.2Z" fill="url(#g2gold)"/><path d="M10 3L12.8 4.2 15.8 7.2 17 10 15.8 12.8 12.8 15.8 10 17 7.2 15.8 4.2 12.8 3 10 4.2 7.2 7.2 4.2Z" fill="url(#g2emer)"/><path d="M10 3L10 17M3 10H17M5 5L15 15M15 5L5 15" stroke="#a7f3d0" stroke-width=".35" opacity=".7"/><path d="M6.5 6.5L10 5 13.5 6.5 10 10Z" fill="#fff" opacity=".45"/><circle class="gl" cx="7" cy="6.5" r="1.3" fill="#fff"/>`);
const hud=c=>S("hd "+c,"0 0 24 24",`<path d="M2 14V2H14" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M6 10V6H10" stroke="#a5f3fc" stroke-width="1.4" fill="none"/><circle cx="2" cy="2" r="1.6" fill="#fff"/>`);
const circuit=c=>S("ci "+c,"0 0 70 22",`<path d="M0 20H14L22 12H44L50 6H70" stroke="#a855f7" stroke-width="1.3" fill="none" opacity=".8"/><path d="M10 20V14H18" stroke="#22d3ee" stroke-width="1" fill="none" opacity=".8"/><circle cx="22" cy="12" r="1.8" fill="#22d3ee"/><circle cx="50" cy="6" r="1.8" fill="#f472b6"/><circle class="pulse" cx="0" cy="20" r="2.2" fill="#fff"/>`);
const scroll=c=>S("sc "+c,"0 0 40 40",`<path d="M3 37C3 18 12 6 30 4C22 9 18 15 18 22C18 28 23 31 28 28C32 25 30 19 26 20C23 21 24 25 26 24" stroke="url(#g2gold)" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M8 30C10 22 15 16 22 13" stroke="#fffbe0" stroke-width="1" fill="none" opacity=".8"/><circle cx="30" cy="4" r="2.4" fill="url(#g2gold)"/><circle cx="3" cy="37" r="2.4" fill="url(#g2gold)"/>`);
const crest=S("cr","0 0 60 30",`<path d="M8 27L5 9 17 18 30 3 43 18 55 9 52 27Z" fill="url(#g2gold)" stroke="#78350f" stroke-width=".9" stroke-linejoin="round"/><path d="M8 27H52V30H8Z" fill="url(#g2goldH)"/><circle cx="5" cy="9" r="2.6" fill="url(#g2gold)"/><circle cx="30" cy="3" r="3" fill="url(#g2gold)"/><circle cx="55" cy="9" r="2.6" fill="url(#g2gold)"/><ellipse cx="30" cy="20" rx="4.2" ry="5" fill="url(#g2ruby)" stroke="#78350f" stroke-width=".6"/><ellipse cx="28.8" cy="18" rx="1.2" ry="1.6" fill="#fff" opacity=".8"/><circle cx="17" cy="22" r="2" fill="url(#g2emer)"/><circle cx="43" cy="22" r="2" fill="url(#g2emer)"/>`);
const brill=S("br","0 0 40 34",`<path d="M8 2H32L39 11 20 33 1 11Z" fill="url(#g2dia)" stroke="#94a3b8" stroke-width=".6"/><path d="M1 11H39M8 2L14 11 20 2 26 11 32 2M14 11L20 33 26 11" stroke="#fff" stroke-width=".7" fill="none" opacity=".9"/><path d="M8 2L14 11H1Z" fill="#fff" opacity=".55"/><path d="M26 11L20 33 39 11Z" fill="#93c5fd" opacity=".35"/>`);
const chip=x=>S("ch","0 0 10 9",`<path d="M2 0H8L10 3 5 9 0 3Z" fill="url(#g2dia)" stroke="#cbd5e1" stroke-width=".4"/><path d="M0 3H10M5 9L3 3 5 0 7 3Z" stroke="#fff" stroke-width=".4" fill="none"/>`,`left:${x}%`);
const planet=S("pn","0 0 60 40",`<ellipse cx="30" cy="20" rx="28" ry="7" fill="none" stroke="url(#g2ring)" stroke-width="2.4" transform="rotate(-14 30 20)"/><circle cx="30" cy="20" r="11" fill="url(#g2pl1)"/><path d="M21 17Q30 14 39 18M20 22Q30 19 40 23" stroke="#fed7aa" stroke-width="1" fill="none" opacity=".7"/><path d="M2 23A28 7 -14 0 0 58 10" fill="none" stroke="url(#g2ring)" stroke-width="2.4" transform="rotate(0)"/><g class="moon"><circle cx="54" cy="6" r="3" fill="url(#g2pl2)"/></g>`);
const wing=c=>S("wg "+c,"0 0 50 60",[0,1,2,3,4].map(i=>`<path d="M48 30C${36-i*5} ${22-i*6} ${22-i*4} ${12-i*4} ${6-i} ${4+i*2}C${14-i*2} ${18-i*1} ${26-i*2} ${28-i*2} 48 32Z" fill="url(#g2feather)" opacity="${1-i*.12}"/>`).join("")+`<path d="M48 31C34 26 20 18 8 8" stroke="#fff7c2" stroke-width=".8" fill="none" opacity=".7"/>`);
const phxCrest=S("px","0 0 40 30",`<path d="M4 30C6 18 12 14 14 4C18 12 18 18 20 22C22 14 24 8 28 2C30 12 28 18 32 22C34 18 36 16 38 14C38 22 36 26 36 30Z" fill="url(#g2fire)"/><path d="M12 30C14 22 18 20 20 14C22 20 24 24 28 30Z" fill="#fff7c2" opacity=".8"/>`);
const bhole=S("bh","0 0 70 70",`<g class="disk"><ellipse cx="35" cy="35" rx="33" ry="33" fill="url(#g2disk)"/></g><circle cx="35" cy="35" r="11" fill="#000"/><circle cx="35" cy="35" r="12.5" fill="none" stroke="#fde68a" stroke-width="1.2" opacity=".9"/>`);
const tag=t=>`<i class="d tg">${t}</i>`;
const P=n=>Array.from({length:n},(_,i)=>`<i class="d p p${i+1}"></i>`).join("");
/* ---- frames ---- */
export const FX2={
 mint:{p:70,html:`<i class="r"></i><i class="g"></i><i class="d c1">${leafSprig}</i><i class="d c2">${leafSprig}</i>${P(3)}`},
 sky:{p:100,html:`<i class="r"></i><i class="g"></i><i class="d sunw">${sun}</i><i class="d cw w1">${cloud("a")}</i><i class="d cw w2">${cloud("b")}</i><i class="d cw w3">${cloud("c")}</i>`},
 sunset:{p:150,html:`<i class="r"></i><i class="g"></i><i class="d hz"></i><i class="d bw b1">${bird("a")}</i><i class="d bw b2">${bird("b")}</i><i class="d bw b3">${bird("c")}</i>`},
 neon:{p:200,html:`<i class="r"></i><i class="g"></i><i class="d pool"></i><i class="d k1">${clip("")}</i><i class="d k2">${clip("")}</i><i class="d k3">${clip("")}</i><i class="d k4">${clip("")}</i><i class="d spark"></i>`},
 candy:{p:280,html:`<i class="r"></i><i class="g"></i><i class="d c1">${candy("")}</i><i class="d c2">${candy("")}</i>${P(8)}`},
 ice:{p:350,html:`<i class="r"></i><i class="g"></i><i class="d icw">${icicles}</i><i class="d f1">${flake("")}</i><i class="d f2">${flake("")}</i>${P(6)}`},
 lava:{p:450,html:`<i class="r"></i><i class="g"></i><i class="d cracks"></i>${P(8)}<i class="d bub b1"></i><i class="d bub b2"></i><i class="d bub b3"></i>`},
 emerald:{p:550,html:`<i class="r"></i><i class="g"></i><i class="d e1">${gem("")}</i><i class="d e2">${gem("")}</i><i class="d e3">${gem("")}</i><i class="d e4">${gem("")}</i><i class="d e5">${gem("big")}</i>`},
 rgb:{p:650,html:`<i class="r"></i><i class="g"></i><i class="d h1">${hud("")}</i><i class="d h2">${hud("")}</i><i class="d h3">${hud("")}</i><i class="d h4">${hud("")}</i><i class="d q1">${circuit("")}</i><i class="d q2">${circuit("")}</i>`},
 gold:{p:800,html:`<i class="r"></i><i class="g"></i><i class="d in"></i><i class="d s1">${scroll("")}</i><i class="d s2">${scroll("")}</i><i class="d s3">${scroll("")}</i><i class="d s4">${scroll("")}</i><i class="d crw">${crest}</i>${P(3)}`},
 diamond:{p:1000,html:`<i class="r"></i><i class="g"></i><i class="d chips">${[6,14,22,30,70,78,86,94].map(chip).join("")}</i><i class="d disp"></i><i class="d brw">${brill}</i>${P(8)}`},
 cosmos:{p:1200,html:`<i class="r"></i><i class="g"></i><i class="d stars"></i><i class="d pnw">${planet}</i>${P(6)}<i class="d sat">🛰️</i>`},
 phoenix:{p:1500,html:`<i class="r"></i><i class="g"></i><i class="d wl">${wing("")}</i><i class="d wr">${wing("")}</i><i class="d pxw">${phxCrest}</i>${P(8)}`},
 holo:{p:0,ex:1,html:`<i class="r"></i><i class="g"></i><i class="d scan"></i>${tag("ZERDROP")}${P(6)}`},
 void:{p:0,ex:1,html:`<i class="r"></i><i class="g"></i><i class="d bhw">${bhole}</i><i class="d strk s1"></i><i class="d strk s2"></i><i class="d strk s3"></i><i class="d strk s4"></i>`}
};
export const fx2Html=k=>FX2[k]?`<i class="f2 fx2-${k}">${FX2[k].html}</i>`:"";
/* ---- name styles ---- */
export const NX2={red:{p:60},blue:{p:60},purple:{p:80},gold:{p:150},ocean:{p:200},sunset:{p:250},fire:{p:400},ice:{p:450},rainbow:{p:600},galaxy:{p:800},diamond:{p:1000},chrome:{p:0,ex:1},plasma:{p:0,ex:1}};
/* ---- avatar effects ---- */
const heart=c=>S("ht "+c,"0 0 20 18",`<path d="M10 17C4 12.5 1 9.5 1 5.8 1 3 3.2 1 5.8 1 7.6 1 9.2 2 10 3.6 10.8 2 12.4 1 14.2 1 16.8 1 19 3 19 5.8 19 9.5 16 12.5 10 17Z" fill="currentColor"/><ellipse cx="5.6" cy="5" rx="2" ry="1.3" fill="#fff" opacity=".7" transform="rotate(-30 5.6 5)"/>`);
const flk=S("fl","0 0 24 24",`<g stroke="#fff" stroke-width="2" stroke-linecap="round">${[0,60,120].map(a=>`<g transform="rotate(${a} 12 12)"><path d="M12 2V22M12 5L9.5 3M12 5L14.5 3M12 19L9.5 21M12 19L14.5 21"/></g>`).join("")}</g>`);
const snowcap=S("cap","0 0 60 26",`<path d="M2 24C2 12 14 4 30 4S58 12 58 24C52 20 48 22 44 19C40 23 35 21 32 23C28 20 22 23 18 20C14 23 8 21 2 24Z" fill="#fff"/><path d="M8 18C14 11 22 8 30 8" stroke="#e0f2fe" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M2 24C8 21 14 23 18 20C22 23 28 20 32 23C35 21 40 23 44 19C48 22 52 20 58 24" fill="none" stroke="#bae6fd" stroke-width="1.5"/>`);
const flame=c=>S("fm "+c,"0 0 20 36",`<path d="M10 35C3 35 0 30 1 24 2 18 6 15 7 9 9 13 10 16 10 18 11 13 13 8 16 4 17 12 20 17 19 25 18 31 15 35 10 35Z" fill="url(#g2fire)"/><path d="M10 34C6 34 5 31 5.5 28 6 25 8 23 8.5 20 10 23 10.5 25 10.5 26 11.5 24 12.5 22 13.5 21 14.5 25 15 28 14 31 13 33 12 34 10 34Z" fill="#fff7c2" opacity=".9"/>`);
const arc=c=>S("ac "+c,"0 0 40 16",`<path d="M1 8L6 3 10 11 15 2 19 13 24 4 28 12 33 5 39 9" stroke="#e0f2fe" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M1 8L6 3 10 11 15 2 19 13 24 4 28 12 33 5 39 9" stroke="#38bdf8" stroke-width="4" fill="none" opacity=".35" stroke-linejoin="round"/>`);
const feather=c=>S("fe "+c,"0 0 12 26",`<path d="M6 25C6 18 6 8 6 1" stroke="#d6d3d1" stroke-width=".8"/><path d="M6 2C10 6 11 14 6 22C1 14 2 6 6 2Z" fill="#fff" stroke="#e7e5e4" stroke-width=".5"/><path d="M6 6L9 9M6 10L9.5 13M6 14L9 17M6 6L3 9M6 10L2.5 13M6 14L3 17" stroke="#e7e5e4" stroke-width=".4"/>`);
const shard=c=>S("sh "+c,"0 0 14 30",`<path d="M7 0L13 9 10 30H4L1 9Z" fill="url(#g2dia)" stroke="#bae6fd" stroke-width=".6"/><path d="M7 0L7 30M1 9L13 9" stroke="#fff" stroke-width=".5" opacity=".9"/><path d="M7 0L1 9H7Z" fill="#fff" opacity=".6"/>`);
const PL=n=>Array.from({length:n},(_,i)=>`<i class="q q${i+1}"></i>`).join("");
export const AX2={
 glow:{p:80,b:`<i class="halo2"></i>`,f:PL(5)},
 ring:{p:150,b:`<i class="rgb2 back"></i>`,f:`<i class="rgb2 front"></i><i class="mo"></i>`},
 hearts:{p:250,b:`<i class="halo2"></i><i class="burst"></i>`,f:[1,2,3,4,5,6].map(i=>`<i class="hq${i}">${heart("")}</i>`).join("")},
 snow:{p:300,b:`<i class="frost"></i>`,f:`<i class="capw">${snowcap}</i>`+[1,2,3,4,5,6,7].map(i=>`<i class="sf${i}">${flk}</i>`).join("")},
 sparkle:{p:400,b:`<i class="dots"></i>`,f:PL(7)},
 fire:{p:550,b:[1,2,3,4,5].map(i=>`<i class="fl${i}">${flame("")}</i>`).join("")+`<i class="heat"></i>`,f:PL(6)},
 bolt:{p:700,b:`<i class="eglow"></i>`,f:[1,2,3,4].map(i=>`<i class="ar${i}">${arc("")}</i>`).join("")+`<i class="flash"></i>`},
 halo:{p:900,b:`<i class="rays"></i><i class="hl back"></i>`,f:`<i class="hl front"></i>`+[1,2,3].map(i=>`<i class="fe${i}">${feather("")}</i>`).join("")},
 orbit:{p:1100,b:`<i class="orb o1"></i><i class="orb o2"></i><i class="stars2"></i>`,f:`<i class="pl p1"><b></b></i><i class="pl p2"><b></b></i>`},
 aurora:{p:0,ex:1,b:`<i class="aur a1"></i><i class="aur a2"></i><i class="aur a3"></i>`,f:PL(5)},
 crystal:{p:0,ex:1,b:`<i class="cglow"></i>`,f:[1,2,3,4,5].map(i=>`<i class="cs${i}">${shard("")}</i>`).join("")+PL(3)}
};
export const ax2Wrap=(k,av)=>AX2[k]?`<span class="aw2 ax2-${k}"><i class="ab">${AX2[k].b}</i>${av}<i class="af">${AX2[k].f}</i></span>`:av;
