(function(){"use strict";const h=a=>document.getElementById(a),_=a=>document.getElementById(a),R=a=>a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");function J(a,e,s){const i=document.createElement("a");i.download=s,i.href=URL.createObjectURL(new Blob([a],{type:e})),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e3)}const T={differential:"Differential",ackermann:"Ackermann"},de=[[5,1403,15],[5,1431,15],[5,1403,15],[3,566,14],[3,1091,7],[3,566,14],[2,472,7],[2,1041,6],[2,472,7],[8,2352,23],[8,2378,23],[8,2244,21],[5,2283,25],[5,2283,25],[5,1403,15],[4,1806,8],[4,1826,14],[4,1229,14],[9,3358,27],[9,3356,27],[9,2350,22],[8,2787,26],[8,2813,26],[8,2244,21],[5,2283,25],[5,2577,18],[5,1403,15],[10,3599,34],[10,3624,34],[10,3026,32],[9,3592,34],[9,3619,34],[10,3026,32],[7,2780,26],[7,2807,26],[7,2175,14],[11,4550,37],[11,4575,37],[11,3977,35],[10,3599,34],[10,3624,34],[10,3026,32],[8,2787,26],[8,2813,26],[8,2244,21],[12,5391,47],[12,5592,48],[12,4383,42],[11,5162,40],[11,5184,47],[11,3977,35],[10,3599,34],[10,3624,34],[10,3026,32]],ce=[[1,10,0,0,9,6,3,2,0,-.43],[2,17,0,0,15,12,6,0,0,-.89],[9,37,0,0,28,15,10,9,0,-1.71],[36,79,0,0,43,30,9,11,0,-3.4],[6,10,0,0,4,4,-2,3,-3,-3.2],[15,22,0,0,7,5,0,4,-3,-6.64],[33,46,0,0,13,10,0,8,-10,-13.17],[75,94,0,0,19,11,3,8,-22,-26.25],[5,9,0,0,4,3,4,1,0,-.47],[14,21,0,0,7,5,7,3,0,-.73],[23,33,0,4,10,8,8,7,0,-1.34],[23,33,0,18,10,10,8,8,-8,-2.12],[10,12,0,0,2,2,-2,0,-6,-3.81],[22,24,0,0,2,2,0,0,-12,-7.49],[46,48,0,0,2,0,0,0,-21,-14.69],[86,81,7,9,-5,-11,-7,-10,-39,-28.95],[1,10,0,0,9,6,0,2,0,-.46],[2,17,0,0,15,9,3,0,0,-.92],[9,34,0,0,25,12,7,6,0,-1.74],[36,76,0,0,40,27,6,8,0,-3.49],[6,10,0,0,4,4,-2,2,-3,-3.2],[15,22,0,0,7,5,0,3,-3,-6.65],[33,46,0,0,13,9,0,7,-10,-13.22],[77,94,0,0,17,9,3,7,-22,-26.36],[5,9,0,0,4,3,4,1,0,-.47],[14,21,0,0,7,5,7,3,0,-.73],[23,33,0,4,10,8,8,7,0,-1.34],[23,33,0,18,10,10,8,8,-8,-2.12],[10,12,0,0,2,2,-2,0,-6,-3.83],[22,24,0,0,2,2,0,0,-12,-7.52],[46,48,0,0,2,0,0,0,-22,-14.75],[86,81,7,9,-5,-11,-7,-10,-40,-29.06],[0,7,0,0,7,5,2,1,0,-1.09],[1,13,0,0,12,10,4,-1,0,-2.06],[9,30,0,0,21,12,7,5,0,-3.99],[42,72,0,0,30,21,3,3,0,-7.96],[8,9,0,0,1,1,-1,0,-2,-1.38],[20,21,0,0,1,1,-1,0,-3,-2.94],[44,45,0,0,1,1,-1,0,-7,-5.99],[92,93,0,0,1,1,-1,0,-17,-12.05],[5,8,0,0,3,2,3,1,0,-1.28],[15,20,0,0,5,4,4,1,0,-2.31],[27,32,0,3,5,5,3,2,0,-4.5],[27,32,0,16,5,4,-2,-1,-7,-8.67],[12,12,0,0,0,0,-1,0,-3,-1.32],[24,24,0,0,0,0,-1,0,-6,-2.69],[48,48,0,0,0,-1,-1,-1,-12,-5.23],[88,88,0,1,0,-4,-2,-4,-22,-10.15]],he=["Robot footprint","Other robot’s footprint","Other-campus regression","Shortest bypass","Turn × coverage gap","Random · 100 draws"],pe=["Reference · 4 ms","Finer step · 2 ms","Shifted widths · 4 ms"],X=[3,6,12,24];function O(a,e,s,i=0){return`<label>${e}<select id="value-${a}">${s.map((t,r)=>`<option value="${r}" ${r===i?"selected":""}>${t}</option>`).join("")}</select></label>`}function ue(a){a.insertAdjacentHTML("afterbegin",`
  <div class="walk-study"><div><small>CHICHESTER II · SUSSEX</small>
  <h2>A moving view of the window band</h2>
  <p>Compare 32 paired renders or open a local model for live WebGL.</p></div>
  <a href="./splat.html">Open 3DGS viewer ↗</a></div>
  <div class="pair" id="fleet">
  <article class="study-card"><div class="study-head"><span>Simulation · 12 shared visits</span></div>
    <h2>Can one survey help both robots?</h2>
    <p>Each strategy selects six regions on each campus, at least 30 m apart. We estimate the chance of an arrival from clearance using simulations on the other campus, separately for each drive.</p>
    <label>Shared fleet<select id="fleet-model"><option>Both robots</option><option>Ackermann</option><option>Differential</option></select></label>
    <table><thead><tr><th>Net arrivals</th><th>Original</th><th>Calibrated</th></tr></thead><tbody id="fleet-rows"></tbody></table>
    <p id="fleet-total" aria-live="polite"></p>
    <p>The policies choose different routes. Each comparison tests one width disclosure, with four equally weighted hypothetical widths per route. These are simulator outcomes. The field shortlist stays fixed.</p>
    <h3>How much does width error matter?</h3>
    <p>After freezing selections, we ran eight new widths. The gain below averages the two signs of an assumed measurement error. These are sensitivity tests, with no measured error distribution.</p>
    <table><thead><tr><th>Assumed error</th><th>Original</th><th>Calibrated</th></tr></thead><tbody id="error-rows"></tbody></table>
    <p id="error-note"></p>
    <details><summary>Prediction error on the reference simulation</summary>
    <p>Mean absolute error in predicted gain per region, before → after probability calibration. Lower is better.</p>
    <table><thead><tr><th>Test campus</th><th>Ackermann</th><th>Differential</th></tr></thead><tbody>
    <tr><th>Sussex</th><td>.0343 → .0093</td><td>.0923 → .0560</td></tr>
    <tr><th>Brighton</th><td>.0420 → .0099</td><td>.0898 → .0533</td></tr>
    </tbody></table></details>
  </article>
  <article class="study-card">
    <div class="study-head"><span>Historical LiDAR · estimates only</span></div>
    <h2>Where do we need a tape measure?</h2>
    <p>103 archived passes intersected 42 target segments in Sussex. No Brighton segment met the coverage filter. A missing return does not prove there is open ground.</p>
    <div class="evidence-bar" role="img" aria-label="26 unresolved, 10 single day, 5 unstable, 1 repeatable"></div>
    <p>26 unresolved · 10 single date · 5 unstable · 1 repeatable obstacle gap</p>
    <div class="bench-note"><b>3.4 m · one gap across three dates</b><br>Varying the section and filter gave 3.0–3.6 m. This sensitivity range is not a confidence interval. The gap centre was about 1.63 m from the mapped axis. The map width remains unknown.</div>
    <details><summary>Does the gap extend along the path?</summary>
    <p>Seven cross-sections, 2 m apart, were checked across eight historical traversals. Only two sections showed repeatable gaps, one with oblique approaches. The last two sections had no two-sided estimate. We kept the full path width unknown.</p>
    <p>On 147 wall patches in a later month, a local alignment experiment reduced median disagreement with mapped façades from 0.78 to 0.65 m. This does not establish absolute position accuracy or identify pavement edges.</p></details>
    <p>0 verified robot pairs. The phone form opens a private plan on your device. The studio generates simulated data only.</p>
    <div class="look-row"><a href="./collect.html">Field notebook ↗</a><a href="./world.html?building=w103649001&floor=G">Robot studio ↗</a></div>
    <section id="entrances">
    <h3>Will the robot fit through the door?</h3>
    <p>Simulation · 6 Sussex entrances, 4 assumed widths, 5 lateral starts and 2 robots. Each run drives straight to 1 m inside. A circular footprint reserves room to pivot. An oriented body checks the current heading.</p>
    <table><thead><tr><th>Wall check</th><th>Passed</th><th>Extra stops</th><th>Missed hits</th></tr></thead>
      <tbody><tr><th>Circle</th><td>126</td><td>90</td><td>0</td></tr>
      <tr><th>Oriented</th><td>192</td><td>24</td><td>0</td></tr></tbody></table>
    <p>Reference · 216 passes and 24 contacts in MuJoCo on a level floor. Extra stops include the browser’s 6 cm margin. These trials share geometry and test a straight approach only. They cannot establish real access.</p>
    <div class="look-row"><a href="./world.html?campus=sussex&building=w103649001&entry=n9469334108&drive=ackermann&gap=1.16&shape=disk">Try circle ↗</a><a href="./world.html?campus=sussex&building=w103649001&entry=n9469334108&drive=ackermann&gap=1.16&shape=box">Try oriented ↗</a></div>
    <details id="doorStudy"><summary>Which two entrances would you measure?</summary>
    <p>Separate simulation · 432 approaches at 0° and ±6°, with four new widths. We tested which two out of six doors to measure. A bad decision lets a robot make contact or stops a run that would finish.</p>
    <table aria-label="Door decisions"><thead><tr><th>Drive</th><th>None</th><th>Random</th><th>Sensitive</th><th>All six</th></tr></thead>
    <tbody><tr><th>Ackermann</th><td>100</td><td>78</td><td>77.6</td><td>34</td></tr><tr><th>Differential</th><td>46</td><td>37</td><td>34</td><td>19</td></tr></tbody></table>
    <p>Errors per 216 trials. Lower is better. Before measuring, a majority of width scenarios must allow a pass. The sensitivity rule picks doors where this decision most often changes with width. Results average all tied pairs. Ackermann barely improved on random selection.</p>
    <p>When both drives shared two checks, the sensitivity rule made 110 errors (6 contacts and 104 unnecessary stops). Random pairs averaged 115 errors. The same six entrances recur. These counts do not measure campus route arrivals.</p>
    </details>
    </section>
    <div id="effort">
    <h3>What if the survey has a time limit?</h3>
    <p>Simulation · same 288 scenarios across both robots. Keep the original route at unvisited sites. Each campus gets its own time limit.</p>
    <div class="limits">
    ${O("minutes","Minutes per campus",[20,30,40,50,60,75])}
    ${O("service","Minutes per stop",[3,5,8],1)}
    </div>
    <table><thead><tr><th>Survey</th><th>Stops</th><th>Walk</th><th>Net arrivals</th></tr></thead><tbody id="effort-rows"></tbody></table>
    <p id="effort-note" aria-live="polite"></p>
    <details><summary>How we count travel</summary>
    <p>Exploratory replay on the union of 18 shortlisted sites. Each survey starts and ends near Fulton or Falmer Library, using graph distances at an assumed 1.2 m/s. Select up to six stops per campus, separated by at least 30 m. Short walk fits as many stops as possible, then minimises travel. Time between campuses is excluded. No measured walking times.</p></details>
    </div>
  </article></div>
  <div class="pair" id="survey-value">
  <article class="study-card">
    <div class="study-head"><span>Simulation · Equal survey budgets</span></div>
    <h2>Which surveys change arrivals?</h2>
    <p>For each robot, estimate clearance on its original route and a bypass. Prioritise a width check where rerouting could turn a failure into an arrival.</p>
    <div class="picker">
    ${O("drive","Robot",["Both robots","Ackermann","Differential"])}
    ${O("site","Campus",["Both campuses","Sussex","Brighton · Falmer"])}
    ${O("k","Sites per robot per campus",X,1)}
    ${O("case","Simulation",pe)}
    </div>
    <div id="marginal" aria-live="polite"></div>
    <p>Net change in arrivals on each strategy’s chosen trips. Each region gets four equally weighted width scenarios. No plan counts as a failed arrival. Each pair tests one disclosure in isolation.</p>
    <p id="width-assumption"></p>
    <p>722 regions on mapped routes. Repeated laser coverage informs one baseline only. Different policies choose different trips. These simulations use hypothetical widths and perfect disclosure. No field outcomes.</p>
  </article>
  <article class="study-card" id="detail-notes">
    <div class="study-head"><span>Archived imagery · Local rendering</span></div>
    <h2>Does the detail survive?</h2>
    <p>The browser can render Chichester II with a local model. We compared three model sizes after equal additional training on the same 57 April images. Higher SSIM means closer agreement with held-out photos.</p>
    <table aria-label="Window models"><thead><tr><th>Gaussians</th><th>Same day</th><th>Other day</th><th>Draw</th></tr></thead>
    <tbody><tr><th>Fixed texture</th><td>0.569</td><td>0.502</td><td>—</td></tr>
    <tr><th>16,384</th><td>0.840</td><td>0.757</td><td>6.6 ms</td></tr>
    <tr><th>24,576</th><td>0.841</td><td>0.758</td><td>8.3 ms</td></tr>
    <tr><th>33,600</th><td>0.841</td><td>0.758</td><td>9.8 ms</td></tr></tbody></table>
    <p>10 same-day and 30 other-day views, reused during development. Median warm draw at 320 px in desktop Chrome with software rendering. Physical phones remain untested. The public tour shows rendered images only.</p>
    <div class="bench-note"><b>Sensor check · No change to the mount</b><br>142 of 145 quiet windows passed the burst filter. Across five dates the automatic selection averaged 7.49 px versus 7.46 px for the original mount on an edge alignment proxy. Clock offsets remain unverified.</div>
    <h3>Walk the terrain</h3>
    <p>Core areas sample the EA terrain model at roughly 1.25 m spacing. Interpolation error against the source raster fell from about 8 cm to 4 cm RMS on both campuses. Agreement with local slopes from 80 historical Sussex passes did not improve (2.11 → 2.12 percentage points of mean absolute error). Steps use terrain heights and mapped counts where available. Foliage and pavement widths are illustrative. Routing stays 2D.</p>
    ${[["sussex","Sussex"],["brighton_falmer","Brighton"]].map(([r,l])=>`<div class="look-row"><b>${l}</b>${["steps","path","road"].map(o=>`<a href="./?campus=${r}&mode=walk&ground=${o}">${o} ↗</a>`).join("")}</div>`).join("")}
  </article></div>`);const e=h("fleet-model");e.onchange=()=>{const r=e.selectedIndex,l=[[[18,22],[7,8]],[[18,19],[7,8]],[[12,16],[1,1]]];h("fleet-rows").innerHTML=l.map((d,c)=>`<tr><th>${["Reference","2 ms step","Width shift"][c]}</th>${[0,1].map(p=>`<td>+${r?d[r-1][p]:d[0][p]+d[1][p]}</td>`).join("")}</tr>`).join("");const o=[[[36,45],[3,3]],[[36.5,44],[3.5,3.5]],[[34.5,42],[3.5,3.5]],[[32.5,40],[3,3]]];h("error-rows").innerHTML=o.map((d,c)=>`<tr><th>${["0 cm","±5 cm","±15 cm","±30 cm"][c]}</th>${[0,1].map(p=>`<td>+${r?d[r-1][p]:d[0][p]+d[1][p]}</td>`).join("")}</tr>`).join(""),h("error-note").textContent=`${r?96:192} paired scenarios per strategy. Only Ackermann gained from re-ranking on these widths. No additional drives are counted for the error settings.`,h("fleet-total").textContent=`Net increase in arrivals after disclosure across ${r?48:96} paired simulations per row and strategy. Each loss subtracts one.`},e.dispatchEvent(new Event("change"));const s=r=>+h("value-"+r).value;function i(){const r=(s("minutes")*3+s("service"))*3,l=de.slice(r,r+3);h("effort-rows").innerHTML=l.map(([c,p,v],w)=>`<tr><th>${["Original","Calibrated","Short walk"][w]}</th><td>${c}</td><td>${(p/1e3).toFixed(2)} km</td><td>+${v}</td></tr>`).join("");const[o,d]=l.map(c=>c[2]);h("effort-note").textContent=`From 188 arrivals before disclosure, the original policy reached ${188+o} and calibration reached ${188+d}. `+(d<o?"Calibration lost ground at this budget.":d>o?"Calibration helped at this budget.":"Both policies reached the same total.")}a.querySelectorAll("#effort select").forEach(r=>r.addEventListener("change",i)),i();function t(){const r=s("k"),l=s("case"),o=Array(10).fill(0);let d=0;for(let u=0;u<2;u++)for(let n=0;n<2;n++)s("site")&&s("site")!==u+1||s("drive")&&s("drive")!==n+1||(ce[l*16+u*8+n*4+r].forEach((m,k)=>o[k]+=m),d+=X[r]*4);const[c,p,v,w,...b]=o,f=Math.max(...b.map(Math.abs),1),$=u=>(u>0?"+":"")+Number(u.toFixed(2));h("marginal").innerHTML=`<div class="net-box"><b>${$(b[0])}</b><div>Robot footprint · ${c} → ${p} arrivals of ${d}<br>${b[0]+v} gained · ${v} lost · ${w} with no plan</div></div>`+b.map((u,n)=>`<div class="gain-row"><span>${he[n]}</span><div><i style="${u<0?"right:50%;background:#ba5537":"left:50%"};width:${49*Math.abs(u)/f}%"></i></div><b>${$(u)}</b></div>`).join(""),h("width-assumption").textContent="Widths of "+(l===2?"0.72, 1.06, 1.65 and 2.15":"0.58, 0.94, 1.40 and 2.40")+" m. Rankings stay fixed across the three simulations."}a.querySelectorAll("#survey-value select").forEach(r=>r.addEventListener("change",t)),t()}const me={span:5.38,crown:2.99,fall:.86},fe=9,ve=[[[1,.736,.922],[3,.751,.942],[5,.75,.72],[6,.762,.686],[8,.614,.575],[10,.608,.716]],[[1,.585,.727],[7,.663,.824],[13,.675,.839],[18,.61,.535],[24,.558,.647],[30,.574,.606]]],be=[1,3,6,12],ge=[{name:"Random",values:[[.15,65,.4],[.7,65,.95],[1.4,65,1.85],[2.8,64.95,4]]},{name:"Traffic",values:[[0,65,0],[0,65,7],[4,64,12],[5,64,13]]},{name:"Coverage gaps",values:[[.15,65.05,.4],[.7,65,.95],[1.15,65,1.9],[2.75,64.95,4.4]]},{name:"Turn risk",values:[[2,66,0],[3,66,3],[3,66,4],[11,66,12]]},{name:"Risk + gaps",values:[[2,66,0],[3,66,3],[4,66,4],[11,66,12]]}];function P(a,e,s,i){return`<div class="capture-tabs" role="group" id="${a}" aria-label="${e}">${s.map((t,r)=>`<button aria-pressed="${i===r}">${t}</button>`).join("")}</div>`}function q(a,e,s){const i=h(a).querySelectorAll("button");function t(r){i.forEach((l,o)=>l.setAttribute("aria-pressed",String(r===o))),s(r)}i.forEach((r,l)=>r.onclick=()=>t(l)),t(e)}function we(a){const{span:e,crown:s,fall:i}=me,t=a?e/2:2.757,r=p=>a?s-i*p*p:2.0956+1.1994*Math.sqrt(Math.max(0,1-p*p)),l=(p,v)=>`${210+56*p} ${229-56*v}`,o=Array.from({length:81},(p,v)=>{const w=v/40-1;return"L"+l(w*t,r(w))}).join(" "),c=[2.41,2.6,2.7,2.84,2.92,2.95,2.96,2.97,2.97,2.86,2.74,2.67,2.51].map((p,v)=>`<circle cx="${210+t*56*(v-6)*.85/6}" cy="${229-56*p}" r="3.8" fill="#ffca6e" stroke="#55310b" stroke-width=".8"/>`).join("");h("arch-profile").innerHTML=`<svg viewBox="0 0 420 260" role="img" aria-label="${a?"LiDAR fit":"Earlier arch"} with average laser heights at thirteen relative offsets">
  <defs><pattern id="north-brick" width="34" height="16" patternUnits="userSpaceOnUse"><path d="M0 0H34 M0 8H34 M0 0V8 M17 8V16" fill="none" stroke="#f9beb0" opacity=".25"/></pattern></defs>
  <rect width="420" height="260" fill="#ac6150"/><rect width="420" height="260" fill="url(#north-brick)"/>
  <path d="M${l(-t,0)} ${o} L${l(t,0)}" fill="#102d38" stroke="#f0dac2" stroke-width="9"/>
  ${[1,2,3].map(p=>`<path d="M84 ${229-p*56}h252" stroke="#fff" opacity=".18" stroke-dasharray="3 5"/>`).join("")}
  ${c}
  <path d="M0 230H420V260H0Z" fill="#1b3c47"/>
  <g text-anchor="middle" fill="#fff" font-family="inherit"><text x="210" y="156" font-size="28" font-weight="650">${r(0).toFixed(2)} m</text><text x="210" y="178" font-size="14">Crown above local floor</text>
  <text x="210" y="251" font-size="15">${(t*2).toFixed(2)} m span</text></g></svg>`,h("arch-error").textContent=a?"4.3 cm":"31.8 cm"}function ye(a){a.insertAdjacentHTML("afterbegin",`<div class="pair" id="reconstruction">
   <article class="study-card">
    <div class="study-head"><span>Falmer House · Archived LiDAR</span><a href="./?campus=sussex&mode=walk&building=r5650417">Walk through ↗</a></div>
    <h2>Inside the north gate</h2>
    ${P("gate-tabs","Arch profile",["Earlier arch","LiDAR fit"],1)}
    <div id="arch-profile"></div>
    <div class="datum"><span><i></i>August mean profile</span><strong id="arch-error" aria-live="polite"></strong> mean error</div>
    <p>Two passes on 22 August tested the arch fitted from earlier recordings. Dots average the two passes at matching fractions of the opening. Error uses all 26 height comparisons.</p>
    <p>The <a href="./?campus=sussex&mode=walk&building=w973853899">Chichester II entrance</a> now spans about ${fe.toFixed(1)} m between piers. Both profiles are provisional visual estimates. Route clearance stays unknown.</p>
   </article>
   <article class="study-card">
    <div class="study-head"><span>Chichester II · Offline renders</span><a href="./?campus=sussex&mode=walk&building=w973853899">Visit site ↗</a></div>
    <h2>Where does the glass break up?</h2>
    ${P("front-days","Chichester recording",["24 Apr · Same day","6 May · New day"],0)}
    <div class="front-pair"><span>Photo texture</span><span>3DGS</span></div>
    <div id="front-renders" role="img" aria-label="Matched texture and Gaussian renders of the upper window and brick pillar"></div>
    <div class="front-meter"><output id="front-view"></output><input id="front-range" aria-label="Window viewpoint" type="range" min="0" max="5" value="1"><output id="front-score"></output></div>
    <p>Move between six sampled views. Look at the white band under the windows. Some angles recover its straight edge, others introduce streaks. SSIM measures image similarity, with higher values closer to the reference.</p>
    <div class="bench-note"><b id="front-mean"></b><br>One of 16 regions passed the two-date screen. A single compressed texture lost detail on both days, so the walk keeps its original façade.</div>
   </article>
   </div>
   <div class="pair">
   <article class="study-card">
   <div class="study-head"><span>Simulation · Both campuses</span></div>
   <h2>Which survey would change a route?</h2>
   <p>Choose a budget in 20 m squares. Each trial ranks sites using other trips, reveals assumed widths at selected turns and replans before driving.</p>
   ${P("audit-tabs","Number of survey squares",be.map(s=>String(s)),2)}
   <table id="audit-results" aria-label="Simulated outcome by selection policy"><thead><tr><th>Survey</th><th>Hits</th><th>Arrived</th><th>No plan</th></tr></thead><tbody></tbody></table>
   <div class="bench-note" id="audit-note" aria-live="polite"></div>
   <p>A hit means a selected square contained a prior contact location. Random and coverage-only results average 20 draws. The 116 planned trials reuse trips with two robots and two assumed widths. Another 76 had no initial route.</p>
   <p>Only Sussex had repeat laser coverage. The combined rule falls back to turn risk at Brighton. No physical robot outcomes are available.</p>
   </article>
   <article class="study-card">
   <div class="study-head"><span>Historical sensors · Targetless calibration</span></div>
   <h2>All 838 candidates checked</h2>
   <div class="motion-key" aria-label="838 checked windows" style="grid-template-columns:256fr 75fr 457fr 50fr"><i></i><i></i><i></i><i></i></div>
   <div class="motion-counts"><span>256 near still</span><span>75 low motion</span><span>457 inertial gaps</span><span>50 other rejects</span></div>
   <p>The final 574 checks added 151 usable motion windows. Across the archive, 201 passed motion screening and included compatible camera intrinsics. Eleven near-still views supplied the fixed fit.</p>
   <table aria-label="Median image edge distance"><thead><tr><th>Test · pixels</th><th>Mount</th><th>Koide</th><th>Refined</th></tr></thead><tbody>
   <tr><th>Primary · 12</th><td>6.24</td><td>7.67</td><td>7.34</td></tr>
   <tr><th>Extra · 7</th><td>9.11</td><td>9.47</td><td>8.80</td></tr>
   <tr><th>New · 5</th><td>4.29</td><td>6.82</td><td>6.14</td></tr></tbody></table>
   <p>Smaller edge gaps are better. In a separate test with one day held out at a time, the refinement beat standard Koide on four of five days, and the mount on three.</p>
   <div class="bench-note"><b>Original mount retained</b><br>Changing the assumed mount still moved the estimate. Neither external calibration nor clock correction has been validated.</div>
   </article></div>`),ue(a),q("gate-tabs",1,s=>we(s===1));const e=h("front-range");q("front-days",0,s=>{const i=()=>{const t=Number(e.value),[r,l,o]=ve[s][t];h("front-renders").style.backgroundPositionY=(s*6+t)*100/11+"%",h("front-view").textContent="View "+r,e.setAttribute("aria-valuetext","View "+r),h("front-score").textContent=`SSIM ${l.toFixed(3)} / ${o.toFixed(3)}`};h("front-mean").textContent=s?"Mean SSIM · 30 views · 0.627 / 0.702":"Mean SSIM · 10 views · 0.700 / 0.772",e.oninput=i,i()}),q("audit-tabs",2,s=>{h("audit-results").querySelector("tbody").innerHTML=ge.map(i=>`<tr><th>${i.name}</th>${i.values[s].map(t=>`<td>${t}</td>`).join("")}</tr>`).join(""),h("audit-note").textContent=`Before the survey, 65 trials arrived and 51 made contact. ${s===2?"Adding coverage gaps found one more contact than turn risk alone.":"The two turn-based rules covered the same number of contacts."} Both produced one extra Ackermann arrival. Differential arrivals stayed at 50.${s===3?" Twelve plans became unavailable.":""}`})}function $e(a){a.insertAdjacentHTML("afterbegin",`<div class="pair" id="replay">
    <article class="study-card">
     <div class="study-head"><span>Sussex · Pevensey I</span><a href="./?campus=sussex&mode=walk&building=r7700982&reverse=1&detail=1">Preview on the bridge ↗</a></div>
     <h2>One window band, two recordings</h2>
     <div class="capture-tabs" role="group" aria-label="Bridge recording">
     <button aria-pressed="true">6 May · Same day</button>
     <button aria-pressed="false">22 Aug · Cross-day</button></div>
     <figure><figcaption>Fused photo texture</figcaption><div class="window-crop" role="img" aria-label="Window band rendered from a flat texture"></div></figure>
     <figure><figcaption>3D Gaussian splatting</figcaption><div class="window-crop splat" role="img" aria-label="Window band rendered from 3D Gaussians"></div></figure>
     <label class="replay-controls">View <input aria-label="Bridge view" type="range" min="1" max="10" value="5"><output></output></label>
     <p id="recording-note"></p>
     <p>Move the slider to compare matching rendered crops. Both methods used 57 training views from May. The map preview uses a single 6 kB image baked from the Gaussian model. It loses detail, so it stays optional.</p>
    </article>
    <article class="study-card">
     <div class="study-head"><span>Historical sensor replay · 2026</span></div>
     <h2>Which details carry over?</h2>
     <p>Each cell gives mean PSNR in dB and structural similarity. Higher values indicate closer agreement with held-out photographs.</p>
     <table aria-label="Held view reconstruction results"><thead><tr><th>Site · views</th><th>Texture</th><th>3DGS</th></tr></thead>
     <tbody><tr><th>Bridge · 10</th><td>27.33 / .909</td><td>28.55 / .921</td></tr>
     <tr><th>Bridge · 48¹</th><td>16.85 / .821</td><td>16.88 / .824</td></tr>
     <tr><th>Café · 10</th><td>22.93 / .824</td><td>25.21 / .859</td></tr>
     <tr><th>Café · 39¹</th><td>16.98 / .623</td><td>15.71 / .544</td></tr></tbody></table>
     <p>¹ Other day, fixed model. The café used 57 training views on 23 April and a separate recording on 24 April. The bridge retained a small advantage in August. The café lost detail on the second day and remains unchanged.</p>
     <div class="bench-note"><b>Why keep the original?</b><br>In a separate test on the narrower window strip, the compressed map preview fell below the fused photo texture on both days. August structural similarity fell from .765 to .749. The placement is approximate and affects appearance only.</div>
     <p>Views along a single approach are correlated. These scores describe two local patches.</p>
    </article>
    </div>
    <div class="pair">
    <article class="study-card">
      <div class="study-head"><span>First pass · Motion screening</span></div>
      <h2>Where was the rig nearly still?</h2>
      <p>The archive contained 36 files and 34 distinct recordings. A trajectory or optical flow pass identified 838 candidates. We checked up to five candidates per recording against all three sensor streams in the first pass.</p>
      <div class="motion-key" aria-label="158 checked windows"><i></i><i></i><i></i><i></i></div>
      <div class="motion-counts"><span>102 near still</span><span>5 low motion</span><span>42 inertial gaps</span><span>9 other rejects</span></div>
      <p>69 near-still and 4 low-motion windows included compatible camera intrinsics. After checking brightness, duplicate views and line support, 11 near-still views supplied the fit. Twelve views from five other dates tested it.</p>
      <div class="bench-note"><b>Additional checks</b><br>Reviewing 106 more candidates brought the combined count to 170 near-still and 10 low-motion windows across 28 recordings. Of these, 146 windows had compatible camera intrinsics.</div>
    </article>
    <article class="study-card">
     <div class="study-head"><span>Targetless alignment · Original mount retained</span></div>
     <h2>How well do the edges line up?</h2>
     <table aria-label="Targetless calibration checks"><thead><tr><th>Method</th><th>Fit · px</th><th>Test · px</th><th>Within 5 px¹</th></tr></thead>
     <tbody>
      <tr><th>Mount</th><td>8.97</td><td>6.24</td><td>45.7%</td></tr>
      <tr><th>HKU-MARS</th><td>24.39</td><td>32.52</td><td>13.0%</td></tr>
      <tr><th>Koide</th><td>8.21</td><td>7.67</td><td>36.3%</td></tr>
      <tr><th>CampusVerse</th><td>8.12</td><td>10.25</td><td>28.5%</td></tr>
     </tbody></table>
     <p>¹ Test set. Pixel distances are medians from projected line samples to image edges. The fit used the same mount estimate, camera intrinsics and point sets for each method. HKU-MARS found intersections in 7 of 11 views. Koide used NID with BFGS.</p>
     <p>Seven further views also favoured the mount on median distance. All three fits were sensitive to the 12 perturbed starts. The scores measure image agreement. Independent pose accuracy and robot performance remain unmeasured.</p>
    </article></div>`);const e=a.querySelector("#replay"),s=e.querySelector("input"),i=e.querySelectorAll("button");let t=0;function r(){const l=Number(s.value);e.style.setProperty("--position",100*(l-1+10*t)/19+"%"),e.querySelector("output").textContent=l+" / 10",e.querySelector("#recording-note").textContent=t?"10 evenly sampled examples from 48 cross-day views.":"All 10 held-out views from the May approach.",i.forEach((o,d)=>o.setAttribute("aria-pressed",String(d===t)))}i.forEach((l,o)=>l.onclick=()=>{t=o,r()}),s.oninput=r,r()}const F=a=>a.toLocaleString("en-GB");function xe(a){const e=a.map(t=>t[0]),s=a.map(t=>-t[1]);return`<svg viewBox="${[Math.min(...e)-5,Math.min(...s)-5,Math.max(...e)-Math.min(...e)+10,Math.max(...s)-Math.min(...s)+10].join(" ")}" role="img" aria-label="OSM ground plan with coloured wall segments by median distance to a LiDAR column">${a.map(([t,r,l,o,d])=>`<line x1="${t}" y1="${-r}" x2="${l}" y2="${-o}" stroke="${d<=1?"#55dbbc":d<=2?"#e8c26e":"#ff8d75"}" stroke-width="1.45" stroke-linecap="round"><title>${d.toFixed(2)} m</title></line>`).join("")}</svg>`}async function ke(){const a=h("pilot");if(a.childElementCount)return;a.textContent="Opening the façade study…";const e=await fetch("./pilot.json").then(n=>n.json());if(e.kind!=="falmer_render_comparison_v1")throw Error("Unexpected pilot");const{followup:s,matching:i,timing:t,benchmark:{texture:r,splat:l}}=e,o=(n,m,k)=>`<tr><th scope="row">${n}</th><td>${m}</td><td>${k}</td></tr>`;a.innerHTML=`<div class="pair">
 <article class="study-card">
  <div class="study-head"><span>Historical image study</span><a href="./?campus=sussex&mode=walk&building=r5650417">Walk to the gate ↗</a></div>
  <div class="recording" role="group" aria-label="Test recording"><button aria-pressed="true">24 Apr · Same day</button><button aria-pressed="false">21 Apr · Cross-day</button></div>
  <div class="comparison" id="wipe">
   <div class="left-view"></div><div class="right-view"></div>
   <span>Photo texture</span><span>3DGS</span><i aria-hidden="true">↔</i>
   <input type="range" id="split" min="0" max="100" value="50" aria-label="Compare photo texture on the left with 3DGS on the right"/>
  </div>
  <div id="captures" aria-label="Held-out camera views">${e.views.map(n=>`<button aria-label="View ${n.view}">${n.view}</button>`).join("")}</div>
  <div id="frame-score" aria-live="polite"></div>
  <p>Drag to compare two rendered crops. Scores use the full shared mask before display compression. The model and texture were fixed on 24 April 2026. Select 21 April to see them from camera positions recorded three days earlier.</p>
 </article>
 <article class="study-card">
  <div class="study-head"><span>24 April · 9 held-out views</span></div>
  <h2>Which version runs on the map?</h2>
  <p>The Falmer House gate uses the fused photo texture. The Gaussian render scored higher on PSNR and slightly lower on structural similarity.</p>
  <table><thead><tr><th>Measure</th><th>Texture</th><th>3DGS</th></tr></thead><tbody>
  ${o("PSNR",r.scores[0].toFixed(2)+" dB",l.scores[0].toFixed(2)+" dB")}
  ${o("SSIM",r.scores[1].toFixed(3),l.scores[1].toFixed(3))}
  ${o("Asset size",(r.bytes/1e3).toFixed(1)+" kB",(l.bytes/1e6).toFixed(2)+" MB")}
  ${o("Median draw",r.median_ms+" ms",l.median_ms+" ms")}
  ${o("95th percentile",r.p95_ms+" ms",l.p95_ms+" ms")}
  </tbody></table>
  <div class="bench-note"><b>Mobile viewport · Software rendering</b><br/>${e.graphics}. ${r.count} timed frames per method including readback. Physical phone performance remains unmeasured.</div>
  <p>Both methods use ${e.training} training views of one upper façade. The trained model has ${F(e.splats)} Gaussians. Only the rendered comparisons and fused texture are served here.</p>
 </article>
 </div>
 <div class="pair lower">
 <article class="study-card" id="cross-day">
  <div class="study-head"><span>Historical images · 21 April 2026</span></div>
  <h2>Does the detail hold up on another day?</h2>
  <p>All ${s.cross.length} sampled views could be located against the original scene. Neither method was retrained. The bars compare mean structural similarity (SSIM) on a common mask. Higher values indicate more similar local structure.</p>
  <div class="quality-key"><span>Photo texture</span><span>3DGS</span></div>
  ${[["24 April",r.scores[1],l.scores[1]],["21 April",s.means.texture[1],s.means.splat[1]]].map(([n,...m])=>`<div class="quality"><b>${n}</b>${m.map(k=>`<div><i style="width:${100*Number(k)}%"></i><strong>${Number(k).toFixed(3)}</strong></div>`).join("")}</div>`).join("")}
  <table><thead><tr><th>21 April</th><th>Texture</th><th>3DGS</th></tr></thead><tbody>
  ${o("PSNR",s.means.texture[0].toFixed(2)+" dB",s.means.splat[0].toFixed(2)+" dB")}
  ${o("SSIM",s.means.texture[1].toFixed(3),s.means.splat[1].toFixed(3))}
  </tbody></table>
  <p>The texture retained more structure on this approach. The small Gaussian advantage in PSNR narrowed across dates. Repeated views share lighting, location and motion, so these are descriptive averages for one façade.</p>
 </article>
 <article class="study-card">
  <div class="study-head"><span>LiDAR and camera · Recorded motion</span></div>
  <h2>How much did timing matter?</h2>
  <p>Query motion at the camera timestamp plus the fitted delay. Each fit uses the first part of that recording. Later rotation errors are reported in degrees RMS.</p>
  <table><thead><tr><th>Time shift</th><th>Original</th><th>Shifted</th></tr></thead><tbody>${s.clock.map(n=>o(`${n.day} Apr · +${n.lag} ms`,n.rms[0].toFixed(4)+"°",n.rms[1].toFixed(4)+"°")).join("")}</tbody></table>
  <h3>Median contour gap in pixels</h3>
  <table aria-label="LiDAR to camera edge distance"><thead><tr><th>Window</th><th>Original</th><th>Time</th><th>Time + pose</th></tr></thead><tbody>${s.edges.map((n,m)=>`<tr><th>${["Fit","Later","21 Apr"][m]} · ${n.frames}</th>${n.px.map(k=>`<td>${k.toFixed(2)}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <div class="bench-note"><b>Original mount retained</b><br/>The new pose reduced training gaps but made the later window worse. These estimates describe two recordings. Hardware synchronisation and absolute extrinsics remain unverified.</div>
 </article></div>
 <div class="pair lower">
 <article class="study-card">
  <div class="study-head"><span>Historical LiDAR · OSM</span></div>
  <h2>How closely do the walls align?</h2>
  <div class="wall-grid">
   <div class="footprint">${xe(i.segments)}<b>↑ N</b></div>
   <div><strong>${i.gate.median.toFixed(2)} m</strong><p>Median distance</p><strong>${i.gate.p90.toFixed(2)} m</strong><p>90th percentile</p><strong>${(100*i.gate.within_2m).toFixed(1)}%</strong><p>Within 2 m</p></div>
  </div>
  <div class="wall-legend"><span>≤ 1 m</span><span>1–2 m</span><span>&gt; 2 m</span></div>
  <p>Each line shows the median distance from an OSM wall segment to the nearest selected LiDAR columns. The fit used a rough location near the gate and excluded these walls. There are no surveyed control points.</p>
  <h3>Denser coverage at the same pose</h3>
  <p>Combining ${F(s.columns)} features from two resolutions brings the median to ${s.fused.median} m and the share within 2 m to ${(100*s.fused.within_2m).toFixed(2)}%. Additional points make nearer matches easier. Global rigid and similarity refits gave worse medians (${s.rigid} and ${s.similarity} m).</p>
  <details><summary>Local alignment · courtyard check</summary><p>Separate exploratory fit on the outside walls only. With shifts bounded to 0.5 m per axis, the same ${F(s.base.n)} withheld courtyard samples changed from ${s.base.median} to ${s.bounded.median} m at the median and ${s.base.p90} to ${s.bounded.p90} m at the 90th percentile. Both shifts reached their bounds. The campus transform is unchanged.</p></details>
  <p>Other held-out walls have a median gap of ${i.near.median.toFixed(2)} m within 15 m of recorded tracks, rising to ${i.all.median.toFixed(1)} m across all held-out areas. Coverage limits interpretation.</p>
 </article>
 <article class="study-card">
  <div class="study-head"><span>Sensor checks · Two recordings</span></div>
  <h2>Do the timestamps match?</h2>
  <div class="stamp"><b>${F(t.depth)} / ${F(t.rgb)}</b> RGB and depth</div>
  <div class="stamp"><b>${F(t.info)} / ${F(t.rgb)}</b> RGB and calibration</div>
  <p>These counts compare recorded timestamps. The earlier coarse lag scan varied between windows. The motion check above uses the recorded intrinsics and filters intervals with missing IMU samples.</p>
  <h3>Terrain and passages</h3>
  <p>The walk follows an Environment Agency terrain grid. Vertical track disagreement on August data was ${i.vertical.median.toFixed(2)} m at the median and ${i.vertical.p90.toFixed(2)} m at the 90th percentile after an offset. A spatial bias model reduced the median to ${s.vertical.median} m but increased the 90th percentile to ${s.vertical.p90} m. The terrain keeps the original elevations. Opening shapes are illustrative.</p>
  <div class="portals"><a href="./?campus=sussex&mode=walk&building=w973853899">North–South Road ↗</a><a href="./?campus=sussex&mode=walk&building=r7700982&reverse=1">Pevensey I ↗</a><a href="./?campus=sussex&mode=walk&building=w1024663506">Arts Road ↗</a><a href="./?campus=sussex&mode=walk&building=w644488769">Biology Road ↗</a></div>
  <div class="bench-note"><b>No measured robot outcomes</b><br/>The planner remains two-dimensional. See the <a href="?tab=visits&campus=sussex">field plan ↗</a> for the separate route audit.</div>
 </article></div>`,a.insertAdjacentHTML("beforeend",`<div class="pair lower">
 <article class="study-card" id="natural-edges">
 <div class="study-head"><span>Historical recordings · April 2026</span></div>
 <h2>Does the alignment transfer?</h2>
 <p>We fitted a small pose change at the gate on 24 April. Each row compares the median distance from projected 3D lines to image edges, in pixels. Smaller gaps indicate closer image agreement.</p>
 <table aria-label="Natural edge alignment"><thead><tr><th>Scene · date</th><th>Mount</th><th>Candidate</th></tr></thead>
 <tbody>${o("Gate fit · 24","5.94","3.51")}${o("Gate later · 24","6.09","5.60")}${o("Gate · 21","6.84","5.76")}${o("Other site · 24","4.45","6.26")}${o("Other site · 21","4.79","5.46")}</tbody></table>
 <div class="bench-note"><b>Kept the original pose</b><br/>At the second location, the gap grew on both dates. Even at the gate, the later 90th percentile rose from 38.71 to 41.36 px. Independent calibration remains pending.</div>
 </article>
 <article class="study-card">
 <div class="study-head"><span>Visual reconstruction · Two campuses</span></div>
 <h2>What came from the street?</h2>
 <p>At Falmer House, images and sparse laser returns informed the approximate shape and size of bins, rails and bollards. Their placement is illustrative. Optional people and parked cars are fictional and have no effect on planning.</p>
 <div class="portals"><a href="./?campus=sussex&mode=walk&building=r5650417">Walk to the gate ↗</a><a href="./?campus=sussex&mode=walk&building=r5650417&life=1">Show people and cars ↗</a></div>
 <h3>Terrain display error · cm RMS</h3>
 <table aria-label="Terrain interpolation"><thead><tr><th>Campus</th><th>3.5 m grid</th><th>2.5 m grid</th></tr></thead><tbody>${o("Sussex","8.70","6.09")}${o("Brighton","9.44","6.48")}</tbody></table>
 <p>These differences compare the display mesh with the same source elevation raster. Surveyed vertical accuracy remains unknown.</p>
 </article></div>`),$e(a),ye(a);const d=h("split"),c=h("wipe");d.oninput=()=>{c.style.setProperty("--split",d.value+"%"),d.setAttribute("aria-valuetext",d.value+"% texture")};const p=Array.from(a.querySelectorAll(".recording button")),v=e.views.length+s.cross.length;c.style.setProperty("--sheet",100*v+"%");let w=e.views,b=0,f=Array.from(h("captures").querySelectorAll("button"));function $(n){const m=w[n];c.style.setProperty("--row",100*(n+b)/(v-1)+"%"),f.forEach((k,S)=>k.setAttribute("aria-pressed",String(n===S))),h("frame-score").textContent=`View ${m.view} · PSNR ${m.texture[0].toFixed(2)} / ${m.splat[0].toFixed(2)} dB · SSIM ${m.texture[1].toFixed(3)} / ${m.splat[1].toFixed(3)}`}function u(n){b=n===0?0:e.views.length,w=n===0?e.views:s.cross,p.forEach((m,k)=>m.setAttribute("aria-pressed",String(n===k))),f=w.map((m,k)=>{const S=document.createElement("button");return S.textContent=String(k+1),S.setAttribute("aria-label",`View ${k+1}`),S.onclick=()=>$(k),S}),h("captures").replaceChildren(...f),$(Math.floor(w.length/2))}p.forEach((n,m)=>n.onclick=()=>u(m)),u(0)}const Z={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Q=([a,e,s])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",a);return Object.keys(e).forEach(t=>{i.setAttribute(t,String(e[t]))}),s?.length&&s.forEach(t=>{const r=Q(t);i.appendChild(r)}),i},Se=(a,e={})=>{const i={...Z,...e};return Q(["svg",i,a])};const Me=a=>Array.from(a.attributes).reduce((e,s)=>(e[s.name]=s.value,e),{}),Ae=a=>typeof a=="string"?a:!a||!a.class?"":a.class&&typeof a.class=="string"?a.class.split(" "):a.class&&Array.isArray(a.class)?a.class:"",Ce=a=>a.flatMap(Ae).map(s=>s.trim()).filter(Boolean).filter((s,i,t)=>t.indexOf(s)===i).join(" "),Te=a=>a.replace(/(\w)(\w*)(_|-|\s*)/g,(e,s,i)=>s.toUpperCase()+i.toLowerCase()),Y=(a,{nameAttr:e,icons:s,attrs:i})=>{const t=a.getAttribute(e);if(t==null)return;const r=Te(t),l=s[r];if(!l)return console.warn(`${a.outerHTML} icon name was not found in the provided icons object.`);const o=Me(a),d={...Z,"data-lucide":t,...i,...o},c=Ce(["lucide",`lucide-${t}`,o,i]);c&&Object.assign(d,{class:c});const p=Se(l,d);return a.parentNode?.replaceChild(p,a)};const je=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const Re=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]];const Fe=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];const Ee=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const _e=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{d:"M6.453 15h11.094"}],["path",{d:"M8.5 2h7"}]];const Oe=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Le=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const He=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Ne=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];const De=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];const Ie=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const Be=({icons:a={},nameAttr:e="data-lucide",attrs:s={},root:i=document}={})=>{if(!Object.values(a).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const t=i.querySelectorAll(`[${e}]`);if(Array.from(t).forEach(r=>Y(r,{nameAttr:e,icons:a,attrs:s})),e==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(l=>Y(l,{nameAttr:"icon-name",icons:a,attrs:s})))}},L={impact:"Route impact",usage:"Route usage",junction:"Junctions",uncertainty:"Uncertainty",random:"Random"},D={impact:"#235fea",usage:"#078570",junction:"#bc5b17",uncertainty:"#8b4ad5",random:"#607189"},We={impact:"Route impact weights the extra detour or disconnection cost by the chance of local failure for each chassis.",uncertainty:"Uncertainty picks regions with high binary entropy of simulated failure across the two chassis.",junction:"Junctions counts training routes that turn in each area. Other regions tie at zero.",usage:"Route usage counts training routes crossing each gate or making a turn in each area.",random:"Random draws uniformly without replacement. It supplies the paired baseline."},E=a=>a.toFixed(2)+"%",ee=a=>(a>0?"+":"")+a.toFixed(2);function Pe(a,e){const s=_("chart"),i=s.clientWidth,t=s.clientHeight;if(!i||!t)return;const r=h("full-scale").checked,l=r?0:Math.max(0,Math.floor((Math.min(...a.map(n=>n.passed))-2)/5)*5),o=r?25:Math.ceil((Math.max(...a.map(n=>n.passed))+2-l)/20)*5,d=Math.min(100,l+4*o),c=n=>46+(i-68)*n/50,p=n=>18+(t-52)*(d-n)/(d-l);let v="";for(let n=l;n<=d;n+=o)v+=`<path d="M46 ${p(n)}H${i-16}" stroke="#dce4f0" stroke-dasharray="3 4"/><text x="35" y="${p(n)+4}" text-anchor="end">${n}%</text>`;for(const n of[0,5,10,20,50])v+=`<text text-anchor="middle" x="${c(n)}" y="${t-8}">${n}</text>`;const w=a.filter(n=>n.policy===e.policy),b=n=>n.map(m=>c(m.pct)+","+p(m.passed)).join(" "),f=D[e.policy],$=`<defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${f}" stop-opacity=".10"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></linearGradient></defs>
  <polygon fill="url(#wash)" points="${c(0)},${p(l)} ${b(w)} ${c(50)},${p(l)}"/>
  <path d="M${c(e.pct)} 9 V${t-29}" stroke="${f}" stroke-width="1.3" stroke-dasharray="4 4"/>`,u=Object.keys(L).sort((n,m)=>+(n===e.policy)-+(m===e.policy)).map(n=>{const m=n===e.policy,k=a.filter(S=>S.policy===n);return`<g stroke="${D[n]}" opacity="${m?1:.76}">
      <polyline points="${b(k)}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${m?3.5:2}" ${n==="random"?'stroke-dasharray="6 5"':""}/>
      ${k.map(S=>`<circle cx="${c(S.pct)}" cy="${p(S.passed)}" r="${m?4:3}" fill="white" stroke-width="2"><title>${L[n]} · ${S.pct}% budget · ${E(S.passed)}</title></circle>`).join("")}</g>`}).join("");s.innerHTML=v+$+u+`<circle cx="${c(e.pct)}" cy="${p(e.passed)}" r="12" fill="${f}" fill-opacity=".16"/><circle cx="${c(e.pct)}" cy="${p(e.passed)}" r="6" fill="${f}" stroke="white" stroke-width="2"/>`,s.setAttribute("aria-label",w.map(n=>`${L[n.policy]} at ${n.pct}% budget, ${E(n.passed)} passed`).join(". "))}function qe(a,e){const s=a.examples.find(o=>o.regime===e.regime),i=s.schedules[e.mode+"-"+e.policy].filter(([,o])=>o<=e.cap),t=new Map(i.map(([o],d)=>[o,d+1])),r=D[e.policy];let l="";for(let o=0;o<5;o++)l+=`<path d="M0 ${o*75}h300M${o*75} 0v300" stroke="#dce4ee" stroke-width="5"/>`;_("grid").innerHTML=l+a.centers.map(([o,d],c)=>{const p=t.get(c),v=p?14:6;return`<g transform="translate(${o*7.5} ${300-d*7.5})" stroke="white" stroke-width="2" fill="${p?r:"#b2bfd2"}">${c<25?`<circle r="${v}"/>`:`<rect x="-${v}" y="-${v}" width="${v*2}" height="${v*2}" rx="3"/>`}${p?`<text text-anchor="middle" y="4.5" font-size="13" stroke="none" fill="white" font-weight="650">${p}</text>`:""}</g>`}).join(""),h("example-title").textContent=L[e.policy]+" · seed "+s.seed,h("example-summary").textContent=`${t.size} of 65 regions surveyed${e.mode==="time"?" in "+(i.at(-1)?.[1]??0)+" simulated seconds":""}.`,h("example-summary").parentElement.style.setProperty("--policy",r)}function Ve(a,e){const s=a.map(({paired_pp:i,...t})=>({source:"synthetic_primitive_benchmark_v2",...t,baseline:e,delta_pp:i[e][0],lower_pp:i[e][1],upper_pp:i[e][2]}));J([Object.keys(s[0]).join(","),...s.map(i=>Object.values(i).join(","))].join(`\r
`),"text/csv","campusverse-simulation.csv")}function Ge(a,e,s){const{regime:i,robot:t,mode:r}=e,l=a.summary.filter(u=>u.regime===i&&u.robot===t&&u.mode===r),o=l.filter(u=>u.pct===+e.pct),d=o.find(u=>u.policy===e.policy)??o[0];e.policy=d.policy,h("sample").textContent=`${T[t]} · ${a.seeds.length} seeds × ${a.held} held-out tasks · Simulation only`,h("at").textContent=r==="time"?`${d.cap.toLocaleString("en")} s limit`:`${d.cap} regions`;const c=h("policies");c.replaceChildren();for(const u of o.sort((n,m)=>m.passed-n.passed)){const n=document.createElement("button");n.style.setProperty("--policy",D[u.policy]),n.dataset.policy=u.policy,n.setAttribute("aria-pressed",String(u===d)),n.innerHTML=`<span>${L[u.policy]}</span><span class="meter"><i style="width:${u.passed}%"></i></span><b>${E(u.passed)}</b>`,n.onclick=()=>{e.policy=u.policy,s(),h("policies").querySelector("[aria-pressed=true]").focus({preventScroll:!0})},c.append(n)}const p=h("baseline");Object.hasOwn(d.paired_pp,e.baseline)||(e.baseline="random"),p.value=e.baseline,p.onchange=()=>{e.baseline=p.value,s()};const[v,...w]=d.paired_pp[e.baseline];h("metrics").innerHTML=`<div><small>${L[d.policy]} · pass</small><strong style="color:${D[d.policy]}">${E(d.passed)}</strong><small>Full evidence ceiling ${E(d.reachable)}</small></div>
  <div><small>Versus ${p.selectedOptions[0].text.toLowerCase()}</small><strong>${ee(v)} pp</strong><small>95% CI [${w.map(ee).join(", ")}] pp</small></div>
  <div><small>Blocked proposals</small><strong>${E(d.blocked)}</strong><small>No route ${E(d.no_route)}</small></div>
  <div><small>Mean survey cost</small><strong>${d.spent} ${r==="time"?"s":"sites"}</strong><small>${r==="time"?d.regions+" regions on average":"One visit per region"}</small></div>`,h("assumptions").textContent=i==="matched"?"Matched priors use the width distributions supplied to the policy. The grid has 40 gates and 25 junctions.":i==="shuffled"?"Shuffled priors move map cues among gates and among junctions. Hidden widths, tasks and cue counts stay identical to the matched maps.":"Reversing the map cues changes both their reliability and obstacle prevalence. Compare policies within this condition.",h("policy-description").textContent=We[d.policy],h("csv").onclick=()=>Ve(l,e.baseline),qe(a,d);const b=()=>Pe(l,d),f=h("full-scale");f.checked=e.scale==="full",f.onchange=()=>{e.scale=f.checked?"full":"auto",s()},b();const $=new ResizeObserver(b);return $.observe(_("chart")),_("chart").onclick=u=>{const n=_("chart").clientWidth,m=(u.clientX-_("chart").getBoundingClientRect().left-46)*50/(n-68);e.pct=String([0,5,10,20,50].sort((k,S)=>Math.abs(m-k)-Math.abs(m-S))[0]),s()},()=>$.disconnect()}function Ue(a,e){const s=a.findIndex(l=>l[0]>=e);if(s<0)return a.at(-1);if(s===0)return a[0];const i=a[s-1],t=a[s],r=(e-i[0])/(t[0]-i[0]);return i.map((l,o)=>l+r*(t[o]-l))}function ze(a,e){const{length:s,width:i,wheelbase:t}=a.robots[e.robot],r=t?"#ffbf68":"#52dcc2",l=e.course==="gate"?"-4.1 -2.25 8.35 4.5":"-4.1 -4.25 6.4 6",o=e.walls.map(([p,v,w,b])=>`<rect x="${p}" y="${v}" width="${w-p}" height="${b-v}" fill="#435876" stroke="#6d85a3" stroke-width=".018"/>`).join(""),d=t/2,c=(p,v)=>`<circle cx="${p}" cy="${v}" r=".042" fill="#092943"/>`;return`<article class="vehicle">
    <div class="between"><h3>${T[e.robot]}</h3><span id="state-${e.robot}" class="outcome"></span></div>
    <svg role="img" aria-label="${T[e.robot]} simulated trajectory" viewBox="${l}" data-robot="${e.robot}">
    <defs><pattern id="tile-${e.robot}" width=".5" height=".5" patternUnits="userSpaceOnUse"><path d="M0 .5V0H.5" stroke="#304967" stroke-width=".012" fill="none"/></pattern></defs>
    <g transform="scale(1,-1)"><rect x="-8" y="-8" width="16" height="16" fill="url(#tile-${e.robot})"/>
    ${o}<path d="${e.course==="gate"?"M2.6 -1v2":"M-1 2.6h2"}" stroke="#c1d2e9" stroke-width=".027" stroke-dasharray=".08 .07"/>
    <polyline id="trail-${e.robot}" fill="none" stroke="${r}" stroke-width=".046" stroke-linecap="round"/>
    <g id="pose-${e.robot}">
    <rect x="${d-s/2}" y="${-i/2}" width="${s}" height="${i}" rx=".045" fill="${r}" stroke="#fbfcff" stroke-width=".02"/>
    <rect x="${d+s*.21}" y="${-i*.32}" width="${s*.16}" height="${i*.64}" fill="#1c4265" rx=".027"/>
    ${c(0,0)}</g></g></svg>
    <div class="between"><span>${s.toFixed(2)} × ${i.toFixed(2)} m</span><b>${e.clear}/${e.trials} clear</b></div>
    <p>${t?"Wheelbase "+t+" m · "+a.robots[e.robot].max_steer_deg+"° inner limit":"Two drive wheels · pivot turn"}</p>
    </article>`}function Ke(a,e){const s=Object.keys(T).map(f=>a.primitives.find($=>$.course===e.course&&$.width_m===Number(e.width)&&$.robot===f));h("replays").innerHTML=s.map(f=>ze(a,f)).join(""),h("solver").textContent="MuJoCo "+a.version,h("course-title").textContent=(e.course==="gate"?"Straight gate":"Left turn · 90°")+" · "+Number(e.width).toFixed(2)+" m",h("replay-caption").textContent="Nominal approach at 0.60 m/s. Counts below include all tested approaches for this width.";const i=h("clock"),t=Math.max(...s.map(f=>f.elapsed_s));i.max=String(t),i.step="0.001";let r=0,l=0,o=t;const d=h("play");function c(f){o=Math.min(f,t),i.value=String(o),h("time").textContent=o.toFixed(2)+" s";for(const $ of s){const[,u,n,m]=Ue($.trace,o);h("pose-"+$.robot).setAttribute("transform",`translate(${u} ${n}) rotate(${m*180/Math.PI})`),h("trail-"+$.robot).setAttribute("points",$.trace.filter(x=>x[0]<o).map(x=>x[1]+","+x[2]).concat(u+","+n).join(" "));const k=h("state-"+$.robot),S=o>=$.elapsed_s-1e-5;k.dataset.result=S?$.status:"running",k.textContent=S?($.status==="clear"?"Clear":$.status==="contact"?"Contact":"Timeout")+" · "+$.elapsed_s.toFixed(2)+" s":"In progress"}}function p(){cancelAnimationFrame(r),r=0,d.textContent=o>=t?"Replay":"Play"}const v=f=>{c(Math.max(0,(f-l)/1e3)),o>=t?p():r=requestAnimationFrame(v)};d.onclick=()=>{if(r)return p();o>=t&&c(0),l=performance.now()-1e3*o,d.textContent="Pause",r=requestAnimationFrame(v)},i.oninput=()=>{c(i.valueAsNumber),p()},h("restart").onclick=()=>{c(0),p()};const w=a.primitives.reduce((f,$)=>f+$.trials,0),b=a.primitives.reduce((f,$)=>f+$.clear,0);return h("sim-summary").textContent=`${b} of ${w} local trials cleared. The remaining ${w-b} hit a wall. Each gate used three combinations of approach offset, grip and speed. Each corner was also mirrored for a right turn. All classifications agreed at ${a.dt_s*1e3} ms and ${a.dt_s*500} ms. The pass criterion is physical contact avoidance and reaching the exit, without the separate map safety margin.`,c(t),p(),p}const Je=!!document.querySelector('meta[name="campusverse-static"]');async function V(a){const e=Je?"./data/"+a+".json":"/api/"+a,s=await fetch(e);if(!s.ok){const i=await s.json().catch(()=>({}));throw new Error(i.error||"Campus data unavailable. Please reload.")}return s.json()}const H={arrived:"Arrived",boundary_contact:"Corridor contact",building_contact:"Building contact",start_overlap:"Start overlap",no_plan:"No plan"},G=new Map;function Xe(a,e){return a.summary.map(({robot:s,width_m:i,counts:t})=>{const r=Object.values(t).reduce((c,p)=>c+p,0),l=r-(t.no_plan||0),o=s===e.robot&&i===Number(e.width),d=Object.keys(H).map(c=>`${H[c]} ${t[c]||0}`).join(" · ");return`<button class="run-bar" aria-pressed="${o}" data-robot="${s}" data-width="${i.toFixed(2)}" title="${d}">
    <strong>${T[s]} · ${i.toFixed(2)} m</strong>
    <strong>${t.arrived||0}/${l}</strong>
    <span aria-label="${d}">${Object.keys(H).map(c=>`<i class="${c}" style="width:${100*(t[c]||0)/r}%"></i>`).join("")}</span></button>`}).join("")}function Ze(a,e,s,i){const t=a.getContext("2d"),r=a.clientWidth,l=a.clientHeight,o=Math.min(devicePixelRatio,2),d=document.createElement("canvas");d.width=a.width=Math.round(r*o),d.height=a.height=Math.round(l*o);const c=d.getContext("2d");c.scale(o,o),t.scale(o,o);const p=s.map(x=>x[0]),v=s.map(x=>x[1]),w=Math.min(...p),b=Math.min(...v),f=Math.max(...p)-w,$=Math.max(...v)-b,u=Math.min((r-56)/(f+15),(l-60)/($+15)),n=([x,M])=>[(x-w-f/2)*u+r/2,(b+$/2-M)*u+l/2];c.fillStyle="#e8f1e8",c.fillRect(0,0,r,l),c.lineJoin=c.lineCap=t.lineJoin=t.lineCap="round";function m(x,M){M.moveTo(...n(x[0]));for(const y of x.slice(1))M.lineTo(...n(y))}for(const x of e.roads){c.beginPath();for(const[,M,y]of x.segments)m([M,y],c);c.strokeStyle="#fff",c.lineWidth=Math.max(1.3,Math.min(12,(x.width||2.5)*u)),c.stroke()}for(const x of e.buildings)for(const M of x.polygons){c.beginPath();for(const y of M)m(y,c);c.fillStyle="#cbd6de",c.fill("evenodd"),c.strokeStyle="#9cafbd",c.lineWidth=.85,c.stroke()}c.beginPath(),m(s,c),c.strokeStyle="#fff",c.lineWidth=8,c.stroke(),c.strokeStyle="#426be1",c.lineWidth=4,c.setLineDash([6,5]),c.stroke(),c.setLineDash([]);function k(x,M,y,A){x.beginPath(),x.arc(...n(M),A,0,Math.PI*2),x.fillStyle=y,x.fill(),x.lineWidth=2.4,x.strokeStyle="white",x.stroke()}const S=[1,2,5,10,20,50,100,200,500].filter(x=>u*x<68).at(-1)||1;c.fillStyle="#193959",c.font="bold 12px Inter, sans-serif",c.fillRect(14,l-14,S*u,2),c.fillText(S+" m",14,l-19),c.fillText("N ↑",r-35,23);for(const[x,M]of[s[0],s.at(-1)].entries()){k(c,M,"#264ca5",9);const[y,A]=n(M);c.fillStyle="white",c.fillText(x?"B":"A",y-4,A+4)}return x=>{t.drawImage(d,0,0,r,l);const M=i.track;t.beginPath(),t.moveTo(...n([M[0][1],M[0][2]]));let y=[M[0][1],M[0][2]];for(let A=1;A<M.length;A++){const[N,K,st]=M[A],[re,oe,ne]=M[A-1],le=N<=x?1:(x-re)/(N-re);if(y=[oe+le*(K-oe),ne+le*(st-ne)],t.lineTo(...n(y)),N>=x)break}t.strokeStyle="#07846e",t.lineWidth=4,t.stroke(),k(t,y,x>=i.elapsed_s&&i.status!=="arrived"?"#d4502b":"#047460",7)}}function Qe(a,e,s){const i=a.runs.filter(y=>y.robot===e.robot&&y.width_m===Number(e.width)),t=i.find(y=>String(y.task)===e.task)||i[0];e.task=String(t.task);const r=y=>`T${String(y.task).padStart(2,"0")} · ${H[y.status]}`,l=a.summary.find(y=>y.robot===e.robot&&y.width_m===t.width_m),o=t.status==="no_plan",d=h("drive-content");d.innerHTML=`<div class="card">
    <div class="topic drive-heading">
      <div class="tag">MuJoCo · Simulation on OSM</div>
      <select id="drive-task" aria-label="Development task">${i.map(y=>`<option value="${y.task}" ${t===y?"selected":""}>${r(y)}</option>`).join("")}</select>
    </div>
    <h2>${R(t.origin)} → ${R(t.target)}</h2>
    ${o?`<div class="no-drive"><h3>No graph path · No simulation</h3><p>This task remains in the count of disconnected pairs.</p><a class="text-link" href="./field.html?campus=${encodeURIComponent(e.campus)}&task=${t.task}">Inspect this disconnection ↗</a></div>`:`<p class="small">${t.route_m.toFixed(1)} m map path · ${t.unknown}/${t.segments} segments use assumed width</p>
    <div class="drive-map"><canvas id="drive-map" aria-label="Simulated axle trajectory on the campus map"></canvas>
    <div id="map-message" role="status">Drawing map…</div></div>
    <div class="route-key"><span>Map centre line</span><span>Simulated path</span></div>
    <div class="drive-clock"><button class="primary" id="drive-play" disabled>Replay</button>
    <input type="range" aria-label="Simulated time" id="drive-clock" min="0" max="${t.elapsed_s}" step="any" value="${t.elapsed_s}"><output id="drive-time"></output></div>
    <div class="drive-details"><b data-result="${t.status}">${H[t.status]}</b><span>${t.travel_m.toFixed(1)} m driven</span><span>${t.peak_error_m.toFixed(2)} m peak error</span></div>`}
    </div>
    <div class="card">
    <div class="tag">All ${i.length} tasks · Simulation</div>
    <h2>Arrivals per planned route</h2>
    <p class="small">Select a row to compare the same task. Bars include all tasks. Fractions exclude missing plans.</p>
    <div id="run-bars">${Xe(a,e)}</div>
    <h3>${T[e.robot]} · ${e.width} m</h3>
    <div class="run-key">${Object.entries(H).map(([y,A])=>`<div><i class="${y}"></i>${A}<b>${l.counts[y]||0}</b></div>`).join("")}</div>
    <a class="text-link" href="?tab=visits&campus=${encodeURIComponent(e.campus)}">See independent checks ↗</a>
    </div>`;const c=h("drive-task");c.onchange=()=>{e.task=c.value,s(),h("drive-task").focus({preventScroll:!0})};for(const y of d.querySelectorAll(".run-bar"))y.onclick=()=>{e.robot=y.dataset.robot,e.width=y.dataset.width,s()};if(o)return;const p=h("drive-map"),v=h("drive-play"),w=h("drive-clock"),b=h("drive-time");let f=0,$=!1,u,n=t.elapsed_s;const m=()=>{w.value=String(n),b.textContent=n.toFixed(t.elapsed_s<1?3:1)+" s",u?.(n)},k=()=>{cancelAnimationFrame(f),f=0,v.textContent=n>=t.elapsed_s?"Replay":"Play"};w.oninput=()=>{n=w.valueAsNumber,k(),m()},v.onclick=()=>{if(f){k();return}v.textContent="Pause",n>=t.elapsed_s&&(n=0);const y=performance.now(),A=n,N=K=>{n=Math.min(t.elapsed_s,A+Math.max(0,K-y)*t.elapsed_s/12e3),m(),n>=t.elapsed_s?k():f=requestAnimationFrame(N)};f=requestAnimationFrame(N)};const S=e.campus,x=new ResizeObserver(()=>M());function M(){const y=G.get(S);!$&&y&&p.clientWidth&&(u=Ze(p,y,a.paths[t.path],t),m(),v.disabled=t.status==="start_overlap",v.disabled&&(v.textContent="Overlap"),h("map-message").hidden=!0)}return m(),x.observe(p),G.has(S)||V(S+"/scene").then(y=>{G.set(S,y),M()}).catch(()=>{$||(h("map-message").textContent="Could not draw map. Reload to retry.")}),()=>{$=!0,cancelAnimationFrame(f),x.disconnect()}}async function Ye(a){const e=location.href;try{await navigator.clipboard.writeText(e),a("Link copied")}catch{window.prompt("Copy this link",e)}}Be({icons:{Share2:Ie,Download:Ee,ChartLine:Re,RotateCcw:He,MapPin:Oe,Box:je,Map:Le,FlaskConical:_e,ClipboardList:Fe,ScanLine:De,Route:Ne}});const et=new URLSearchParams(location.search),g=Object.fromEntries(et);let W,j,I,U=0,te=0;const ae=new Map;let se;const ie=new Map,z=["budget","physics","drives","visits"];z.push("pilot"),document.querySelector('[data-tab="pilot"]').hidden=!1,z.includes(g.tab)||(g.tab="budget");function C(a,e,s,i=a){Object.hasOwn(e,g[i])||(g[i]=s);const t=h(a);t.setAttribute("role","group"),t.setAttribute("aria-label",t.previousElementSibling.textContent),t.replaceChildren();for(const[r,l]of Object.entries(e)){const o=document.createElement("button");o.textContent=l,o.dataset.value=r,o.setAttribute("aria-pressed",String(g[i]===r)),o.onclick=()=>{g[i]=r,B(),t.querySelector("[aria-pressed=true]").focus({preventScroll:!0})},t.append(o)}}async function tt(a){const e=g.campus,s=h("itinerary"),i=new URL("./",location.href).pathname+"field.html?campus="+encodeURIComponent(e)+"&view=first";h("open-field").href=i,h("visit-title").textContent=j[e]+" · First pass",s.textContent="Loading check references…",h("panels").replaceChildren();const t=ae.get(e)??await V(e+"/field");if(ae.set(e,t),a!==U)return;const{visit_plan:r,stops:l,first_pass_covered:o}=t.report,d=t.report.panel;if(d?.baseline){const w=[["update","Survey for map updates","Development route use"],["validation","Independent validation","Keep readings separate"],["coverage","Route validation","Score separately from V"]].map(([b,f,$])=>{const u=d.points.filter(m=>(m.stratum==="route"?"coverage":m.kind)===b);if(!u.length)return"";const n=new URL("./",location.href).pathname+"field.html?campus="+encodeURIComponent(e)+"&view="+b;return`<div class="panel-set ${b}"><a href="${n}" id="open-${b}">${u.length} · ${f} ↗</a><small>${$}</small><div>${u.map(m=>`<a href="${n}&check=${m.rank}" title="${R(m.landmark)}">${R(m.priority)}</a>`).join("")}</div></div>`});h("panels").innerHTML=`<div class="panel-grid">${w.join("")}</div>
      <h3>Held-out tasks · Map only</h3><p class="small">${d.tasks.length} new endpoint pairs · ${d.eligible} eligible segments for V/U · ${d.minimum_spacing_m} m between field sites</p>
      ${Object.entries(d.baseline).map(([b,f])=>`<p class="small"><b>${T[b]}</b> · ${f.planned} candidate paths · Routes touch ${f.validation_sites} of ${d.points.filter($=>$.kind==="validation"&&!$.stratum).length} validation sites. ${d.coverage?.[b]?`With R, covered routes increase from ${d.coverage[b].before_routes} to ${d.coverage[b].after_routes} of ${f.planned}.`:""}</p>`).join("")}
      <p class="small">V samples space. R targets uncovered routes and stays out of map updates. ${e==="brighton_falmer"?"R01 is 24.6 m from an unselected diagnostic point. ":""}Navigation benefit awaits paired field trials.</p>`}if(!r?.length){s.textContent="No first-pass checks available for this campus.";return}const c=r.reduce((w,b)=>w+b.separation_m,0),p=r.reduce((w,b)=>w+b.allowance_min,0),v=r.map(w=>{const b=l.find(f=>f.rank===w.rank);return`<a href="${i}&check=${w.rank}" class="visit">
      <b>${String(w.visit).padStart(2,"0")}</b>
      <div><strong>${R(b.label||b.landmark)}</strong><small>${R(b.osm)} · Check ${String(w.rank).padStart(2,"0")}</small></div>
      <span>${b.kind==="steps"?"Stairs":b.kind==="door"?"Entrance":R(b.kind)}</span>
      <span>${w.visit===1?"Start":w.separation_m.toFixed(1)+" m"}</span>
      <span>${w.allowance_min} min</span></a>`}).join("");s.innerHTML=`<div class="visit-stats">
    <div><strong>${r.length}</strong><small>Proposed checks</small></div>
    <div><strong>${o}</strong><small>Linked route failures</small></div>
    <div><strong>${c.toFixed(1)} m</strong><small>Straight-line sum</small></div>
    <div><strong>${p} min</strong><small>On-site allowance</small></div></div>
    <div class="between"><h3>Suggested visit order</h3><button class="text-link" id="sheet">Download CSV</button></div>
    <p>Open a check for the inspection list. Distances show separation from the previous site. Allow extra time for permitted walking routes and return travel.</p>
    <div class="visits">${v}</div>`,h("sheet").onclick=()=>J(t.downloads["first-pass.csv"],"text/csv",e+"-first-pass.csv")}function B(){I?.(),I=void 0;const a=++U;h("loading").hidden=!0;for(const l of z)h(l).hidden=g.tab!==l,document.querySelector(`[data-tab="${l}"]`).setAttribute("aria-pressed",String(g.tab===l));const e=new URLSearchParams({tab:g.tab,campus:g.campus}),s=g.tab==="drives",i=h("download");i.href=s?"./drives.json":"./study.json",i.download=s?"CampusVerse-campus-runs.json":"CampusVerse-simulation.json";const t=g.tab==="pilot";if(document.querySelector(".intro h1").textContent=t?"Reconstruction studies":"Active reconstruction",document.querySelector(".intro p").textContent=t?"Sussex sensor recordings · Navigation simulations on both campuses":"Which regions should a robot survey first?",i.querySelector("span").textContent=t?"Gate metrics":"Simulation data",i.setAttribute("aria-label",t?"Download Falmer House gate metrics":"Download simulation data"),t)i.href="./pilot.json",i.download="Falmer-House-metrics.json",ke().catch(()=>{h("pilot").textContent="Could not open the façade study. Reload to retry."});else if(g.tab==="budget"){C("robot",T,"differential"),C("mode",{count:"Regions",time:"Time"},"count"),C("regime",{matched:"Matched",shuffled:"Shuffled",shifted:"Reversed"},"matched"),C("pct",{0:"0%",5:"5%",10:"10%",20:"20%",50:"50%"},"20"),g.policy||(g.policy="impact"),I=Ge(W,g,B);for(const l of["robot","mode","regime","pct","policy","baseline"])e.set(l,g[l]);g.scale==="full"&&e.set("scale",g.scale)}else if(g.tab==="physics"){C("course",{corner:"90° turn",gate:"Gate"},"corner");const l=W.primitives.filter(d=>d.course===g.course).map(d=>d.width_m),o=Object.fromEntries(l.map(d=>[d.toFixed(2),d.toFixed(2)+" m"]));g.width=Number(g.width).toFixed(2),C("width",o,g.course==="gate"?"0.60":"1.20"),I=Ke(W,g),e.set("course",g.course),e.set("width",g.width)}else if(s){C("drive-site",j,Object.keys(j)[0],"campus"),C("drive-robot",T,"differential","robot"),g.width=Number(g.width).toFixed(2),C("drive-width",{"1.20":"1.20 m","2.40":"2.40 m"},"1.20","width");const l=se?.campuses[g.campus];if(l&&ie.get(g.campus)===l.graph_sha256){I=Qe(l,g,B);for(const o of["robot","width","task"])e.set(o,g[o])}else h("drive-content").textContent="No reviewed simulation for this map version."}else C("campus",j,Object.keys(j)[0]),tt(a).catch(()=>{a===U&&(h("itinerary").textContent="Could not open the campus report. Reload to retry.")});const r="?campus="+encodeURIComponent(g.campus);h("explorer").href="./"+r,h("atlas").href="./field.html"+r,history.replaceState(null,"","?"+e)}async function at(){const[a,e,s]=await Promise.all([fetch("./study.json").then(t=>t.json()),V("campuses"),fetch("./drives.json").then(t=>t.json()).catch(()=>null)]);if(a.kind!=="synthetic_primitive_benchmark_v2")throw Error("Unknown study");W=a,s?.kind==="map_based_simulation_v1"&&(se=s);for(const t of e)ie.set(t.id,t.graph_sha256);j=Object.fromEntries(e.filter(t=>t.field_ready).map(t=>[t.id,t.short_name])),Object.hasOwn(j,g.campus)||(g.campus=Object.keys(j)[0]||""),!g.campus&&g.tab==="visits"&&(g.tab="budget"),B();for(const t of document.querySelectorAll("[data-tab]"))t.onclick=()=>{g.tab=t.dataset.tab,B()},t.disabled=t.dataset.tab==="visits"&&!g.campus;const i=h("share");i.onclick=()=>Ye(t=>{h("toast").hidden=!1,h("toast").textContent=t,clearTimeout(te),te=window.setTimeout(()=>h("toast").hidden=!0,2e3)}),i.disabled=!1}at().catch(a=>{console.error(a),h("loading").hidden=!1,h("loading").textContent="Could not load the study. Please reload."})})();
