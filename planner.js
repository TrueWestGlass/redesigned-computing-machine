(function(){
function g(id){return document.getElementById(id)}
function dirRow(d){return d==="Not sure"?d:(d==="left"?"Left":"Right")+", seen from outside"}
function send(txt){try{sessionStorage.setItem("plannerText",txt)}catch(x){}location.href="/request-a-quote.html"}
/* sliding */
(function(){var P={single:{n:"Single slide",w:[84,108],b:{FSL:42.375,FBO:null}},bi:{n:"Bi-part",w:[120,216],b:{FSL:51.375,FBO:54.375}}};
var st={type:"single",style:"FSL",dir:"Not sure"},W=g("plW");if(!W)return;
function op(w,t){var o=w/2-(t==="single"?6:12),f=Math.floor(o),h=o-f;return f+(h?" 1/2":"")+"″ ("+Math.round(o*25.4)+" mm)"}function ft(i){return Math.floor(i/12)+"′ "+(i%12)+"″"}function inch(x){var e=Math.round(x*8),w=Math.floor(e/8),r=e%8,fr="";if(r){var n=r,d=8;while(n%2===0){n/=2;d/=2}fr=" "+n+"/"+d}return w+fr+"″ ("+Math.round(x*25.4)+" mm)"}function bo(p,w,s){var b=p.b[s];return b==null?"Confirmed in your quote":inch(b+(w-p.w[0])/2)}
function opts(){return[].slice.call(document.querySelectorAll(".pl-opts input:checked")).map(function(x){return x.value})}
function render(){var p=P[st.type];W.min=p.w[0];W.max=p.w[1];if(W.dataset.t!==st.type){W.value=Math.round((p.w[0]+p.w[1])/2/12)*12;W.dataset.t=st.type}
document.querySelectorAll("#planner .pl-seg").forEach(function(sg){sg.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.v===st[sg.dataset.k])})});
g("plDirBox").hidden=st.type!=="single";g("plWv").textContent=ft(+W.value);g("plWr").textContent="Range for "+p.n.toLowerCase()+": "+ft(p.w[0])+" – "+ft(p.w[1]);
g("plT").textContent=p.n+" · "+(st.style==="FSL"?"Fixed sidelite":"Full breakout");
var o=opts(),rows=(st.type==="single"?[["Slides to the",dirRow(st.dir)]]:[]).concat([["Frame width",ft(+W.value)],["Door opening (approx.)",op(+W.value,st.type)],["Breakout opening (approx.)",bo(p,+W.value,st.style)],["Mounting",g("plMount").value],["Threshold",g("plThr").value],["Transom",g("plTrans").checked?"Yes":"No"],["Finish",g("plFin").value],["Options",o.length?o.join(", "):"None selected"],["Header","6-1/2″ W × 7-1/2″ H"],["Max. moving weight","600 lbs total"],["Code","ANSI A156.10"]]);
g("plD").innerHTML=rows.map(function(r){return"<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>"}).join("");slideDraw("plSvg",{dir:st.dir,kind:st.type,W:+W.value,max:p.w[1],hd:7.5,style:st.style,mount:g("plMount").value,thr:g("plThr").value,trans:g("plTrans").checked,fin:g("plFin").value,opts:o,oin:+W.value/2-(st.type==="single"?6:12),open:op(+W.value,st.type).split(" (")[0],frame:ft(+W.value),name:g("plT").textContent});return rows}
document.querySelectorAll("#planner .pl-seg").forEach(function(sg){sg.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st[sg.dataset.k]=b.dataset.v;render()})});
document.querySelectorAll("#planner select,#planner input").forEach(function(x){x.addEventListener("input",render)});
document.querySelectorAll(".tag.plan[data-plan]").forEach(function(b){b.addEventListener("click",function(){var d=b.dataset.plan,id=d==="fold"?"fplanner":d==="tele"?"tplanner":"planner";["planner","fplanner","tplanner"].forEach(function(x){g(x).style.display=x===id?"":"none"});if(id==="planner"){st.type=d;render()}g(id).scrollIntoView({behavior:"smooth",block:"start"})})});
g("plSend").addEventListener("click",function(){var rows=render();send("Sliding door planner (based on the manufacturer’s selection guide)\n"+g("plT").textContent+"\n"+rows.map(function(r){return r[0]+": "+r[1]}).join("\n"))});
render()})();
/* folding */
(function(){var P={single:{n:"Single-fold",w:[44,63],o:[30,48],b:[36.125,55.125],wt:"300 lbs (single fold)"},bi:{n:"Bi-fold",w:[76,108],o:[52.375,82.625],b:[64.25,96.25],wt:"480 lbs total moving weight"}},st={type:"single",dir:"Not sure"},W=g("fW");if(!W)return;
function ft(i){return Math.floor(i/12)+"′ "+(i%12)+"″"}
function fr(x){var q=Math.round(x*8)/8,f=Math.floor(q),r=q-f,m={0:"",0.125:" 1/8",0.25:" 1/4",0.375:" 3/8",0.5:" 1/2",0.625:" 5/8",0.75:" 3/4",0.875:" 7/8"};return f+m[r]+"″ ("+Math.round(q*25.4)+" mm)"}
function lerp(a,b,w,r){return a[0]+(w-r[0])/(r[1]-r[0])*(a[1]-a[0])}
function render(){var p=P[st.type];W.min=p.w[0];W.max=p.w[1];if(W.dataset.t!==st.type){W.value=Math.round((p.w[0]+p.w[1])/2);W.dataset.t=st.type}
var w=+W.value,op=lerp(p.o,p.o,w,p.w),bo=lerp(p.b,p.b,w,p.w);
document.querySelectorAll("#fplanner .pl-seg").forEach(function(sg){sg.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.v===st[sg.dataset.k])})});g("fDirBox").hidden=st.type!=="single";
g("fWv").textContent=ft(w);g("fWr").textContent="Range for "+p.n.toLowerCase()+": "+ft(p.w[0])+" – "+ft(p.w[1]);g("fT").textContent=p.n+" door";
var rows=(st.type==="single"?[["Folds to the",dirRow(st.dir)]]:[]).concat([["Frame width",ft(w)],["Door opening (approx.)",fr(op)],["Full breakout opening (approx.)",fr(bo)],["Mounting",g("fMount").value],["Finish",g("fFin").value],["Header","7.5″ H × 5.5″ D"],["Max. panel weight",p.wt],["Code","ANSI A156.10"]]);
g("fD").innerHTML=rows.map(function(r){return"<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>"}).join("");slideDraw("fSvg",{dir:st.dir,kind:st.type==="bi"?"f2":"f1",W:w,max:p.w[1],hd:7.5,mount:g("fMount").value,thr:"",trans:false,fin:g("fFin").value,opts:[],oin:op,open:fr(op).split(" (")[0],frame:ft(w),name:p.n+" door"});return rows}
document.querySelectorAll("#fplanner .pl-seg").forEach(function(sg){sg.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st[sg.dataset.k]=b.dataset.v;render()})});
["fW","fMount","fFin"].forEach(function(i){g(i).addEventListener("input",render)});
g("fSend").addEventListener("click",function(){var rows=render();send("Folding door planner (based on the manufacturer’s selection guide)\n"+g("fT").textContent+"\n"+rows.map(function(r){return r[0]+": "+r[1]}).join("\n"))});
render()})();
/* telescopic */
(function(){var P={p3:{n:"Single · 3-panel",w:[61.5,144],o:[32.125,87.125],b:{FSL:[35.5,90.5],FBO:[51.5,134]}},p6:{n:"Bi-part · 6-panel",w:[95.5,192],o:[48.625,113],b:{FSL:[60.625,125],FBO:[79.5,176]}}},st={type:"p3",style:"FSL",dir:"Not sure"},W=g("tW");if(!W)return;
function fi(x){var f=Math.floor(x);return f+(x-f?" 1/2":"")}
function ft(i){return Math.floor(i/12)+"′ "+fi(i%12)+"″"}
function fr(x){var q=Math.round(x*8)/8,f=Math.floor(q),r=q-f,m={0:"",0.125:" 1/8",0.25:" 1/4",0.375:" 3/8",0.5:" 1/2",0.625:" 5/8",0.75:" 3/4",0.875:" 7/8"};return f+m[r]+"″ ("+Math.round(q*25.4)+" mm)"}
function lerp(a,w,r){return a[0]+(w-r[0])/(r[1]-r[0])*(a[1]-a[0])}
function render(){var p=P[st.type];W.min=p.w[0];W.max=p.w[1];if(W.dataset.t!==st.type){W.value=Math.round((p.w[0]+p.w[1])/2);W.dataset.t=st.type}
var w=+W.value;
document.querySelectorAll("#tplanner .pl-seg").forEach(function(sg){sg.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.v===st[sg.dataset.k])})});
g("tDirBox").hidden=st.type!=="p3";g("tWv").textContent=ft(w);g("tWr").textContent="Range for "+p.n.toLowerCase()+": "+ft(p.w[0])+" – "+ft(p.w[1]);
g("tT").textContent=p.n+" · "+(st.style==="FSL"?"Fixed sidelite":"Full breakout");
var rows=(st.type==="p3"?[["Slides to the",dirRow(st.dir)]]:[]).concat([["Frame width",ft(w)],["Door opening (approx.)",fr(lerp(p.o,w,p.w))],["Breakout opening (approx.)",fr(lerp(p.b[st.style],w,p.w))],["Mounting","Concealed"],["Threshold",g("tThr").value],["Transom",g("tTrans").checked?"Yes":"No"],["Finish",g("tFin").value],["Header","6 1/2″ W × 7 1/2″ H"],["Max. moving weight","600 lbs total"],["Code","ANSI A156.10"]]);
g("tD").innerHTML=rows.map(function(r){return"<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>"}).join("");slideDraw("tSvg",{dir:st.dir,kind:st.type,W:w,max:p.w[1],hd:7.5,style:st.style,mount:"Concealed",thr:g("tThr").value,trans:g("tTrans").checked,fin:g("tFin").value,opts:[],oin:lerp(p.o,w,p.w),open:fr(lerp(p.o,w,p.w)).split(" (")[0],frame:ft(w),name:g("tT").textContent});return rows}
document.querySelectorAll("#tplanner .pl-seg").forEach(function(sg){sg.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st[sg.dataset.k]=b.dataset.v;render()})});
["tW","tThr","tTrans","tFin"].forEach(function(i){g(i).addEventListener("input",render)});
g("tSend").addEventListener("click",function(){var rows=render();send("Telescopic sliding door planner (based on the manufacturer’s telescopic selection guide)\n"+g("tT").textContent+"\n"+rows.map(function(r){return r[0]+": "+r[1]}).join("\n"))});
render()})();
/* links such as ?plan=tele open the matching planner */
var q=(location.search.match(/[?&]plan=(single|bi|tele|fold)\b/)||[])[1];
if(q)window.addEventListener("load",function(){var b=document.querySelector('.tag.plan[data-plan="'+q+'"]');if(b)b.click()});
})();
