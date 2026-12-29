(function(){
var RQ={quote:{h:"Request a Quote",l:"Tell us about your project and we’ll follow up with a written estimate.",b:"Submit quote request",s:"Quote request"},
service:{h:"Service Request",l:"Need a repair or maintenance visit? For emergencies, call <a href=\"tel:7783024774\">778-302-4774</a> directly.",b:"Submit service request",s:"Service request"},
consult:{h:"Automatic Door Consultation",l:"Architects, designers and building owners: tell us about your project and we’ll get in touch to talk it through.",b:"Submit consultation request",s:"Consultation request"}};
var RQ_FLOW={quote:["rs-type","rs-door","rs-count","rs-city","rs-contact"],service:["rs-type","rs-issue","rs-urgency","rs-city","rs-contact"],consult:["rs-type","rs-city","rs-contact"]};
var RQ_ALL=["rs-type","rs-door","rs-count","rs-issue","rs-urgency","rs-city","rs-contact"],rqStep=0,rqArrow=false;
var rqReduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function g(i){return document.getElementById(i)}
var f=g("rqForm");if(!f)return;
function rqPick(n){var r=f.querySelector('input[name="'+n+'"]:checked');return r?r.value:""}
function rqT(){var t=g("rqType").value;return RQ[t]?t:"quote"}
function rqCity(){var c=rqPick("city");return c==="Other"?g("rq-other").value.trim():c}
function rqSay(t,k){var m=g("rq-msg");m.textContent=t;m.className="fmsg"+(k?" "+k:"")}
function rqMark(el,bad){el.classList.toggle("bad",bad)}
function rqSync(){var t=rqT(),c=RQ[t],reach=rqPick("reach")||"Call me";
g("rqH").textContent=c.h;g("rqL").innerHTML=c.l;g("rqBtn").textContent=c.b;
g("rqDet").textContent=t==="service"?"Describe the problem (optional)":"Anything else? (optional)";
g("rq-addr-l").hidden=t!=="service";
g("rq-phone-l").hidden=reach==="Email me";g("rq-email-l").hidden=reach!=="Email me";
g("rq-other-wrap").hidden=rqPick("city")!=="Other";
g("rq-emerg").hidden=!(t==="service"&&rqPick("urgency")==="Emergency"&&rqStep>0)}
function rqAnswers(){var flow=RQ_FLOW[rqT()],parts=[],v={"rs-type":RQ[rqT()].s,"rs-door":rqPick("door"),"rs-count":rqPick("count")?rqPick("count")+(rqPick("count")==="1"?" door":" doors"):"","rs-issue":rqPick("issue"),"rs-urgency":rqPick("urgency"),"rs-city":rqCity()};
for(var i=0;i<rqStep;i++){if(v[flow[i]])parts.push(v[flow[i]])}var el=g("rq-sum");el.textContent=parts.join(" · ");el.hidden=!parts.length}
function rqGo(i,focus){var flow=RQ_FLOW[rqT()];rqStep=Math.max(0,Math.min(flow.length-1,i));
RQ_ALL.forEach(function(id){var el=g(id),on=id===flow[rqStep];if(on&&el.hidden){el.hidden=false;el.classList.remove("reveal");void el.offsetWidth;el.classList.add("reveal")}else if(!on)el.hidden=true});
g("rq-back").hidden=rqStep===0;g("rq-prog").textContent="Step "+(rqStep+1)+" of "+flow.length;
rqSay("");rqAnswers();rqSync();
if(focus){var top=f.getBoundingClientRect().top;if(top<120)window.scrollBy({top:top-130,behavior:rqReduce?"auto":"smooth"});
var gr=g(flow[rqStep]),inp=gr.querySelector("input:checked")||gr.querySelector("input");if(inp)try{inp.focus({preventScroll:true})}catch(x){}}}
function rqNextCity(){if(rqCity())rqGo(rqStep+1,true);else{rqMark(g("rs-city"),true);g("rq-other").focus()}}
function rqAdvance(n){if(n==="city"){if(rqPick("city")==="Other")g("rq-other").focus();else rqGo(rqStep+1,true)}else if(n!=="reach")rqGo(rqStep+1,true)}
f.addEventListener("pointerdown",function(){rqArrow=false});
f.addEventListener("keydown",function(e){if(/^Arrow/.test(e.key))rqArrow=true;
if(e.key==="Enter"&&e.target.type==="radio"){e.preventDefault();if(e.target.checked)rqAdvance(e.target.name)}
if(e.key==="Enter"&&e.target.id==="rq-other"){e.preventDefault();rqNextCity()}});
f.addEventListener("change",function(e){if(e.target.name==="rqtype"){g("rqType").value=e.target.value}rqSync();
if(e.target.name&&e.target.type==="radio")rqMark(e.target.closest(".qgroup"),false)});
f.addEventListener("click",function(e){var t=e.target;if(t.type!=="radio")return;var kb=rqArrow;rqArrow=false;if(t.name==="rqtype")g("rqType").value=t.value;
if(!kb&&t.name!=="reach")setTimeout(function(){rqAdvance(t.name)},220)});
f.addEventListener("input",function(e){if(e.target.closest("label"))rqMark(e.target.closest("label"),false);if(e.target.id==="rq-other")rqSync()});
g("rq-back").addEventListener("click",function(){rqGo(rqStep-1,true)});
g("rq-other-next").addEventListener("click",rqNextCity);
var TO=["coastalautomaticsolutions","gmail.com"].join(String.fromCharCode(64)),EP="https://formsubmit.co/ajax/"+TO,EM=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,btn=g("rqBtn");
/* Requests go to the FieldApp first, which emails the office. If it can't be reached, or couldn't send that
   email, the request also goes by email through FormSubmit as before, so none are lost. */
var APP="https://app.coastalautomatics.com/api/website/36c612bc-4f95-4427-aa17-30816f3029e1";
function rqId(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();return"xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g,function(){return Math.floor(Math.random()*16).toString(16)})}
var rqSend=rqId();
/* Tells Google Analytics that a request went through, and nothing about who sent it. It must never stop the form. */
function rqCount(){try{if(window.gtag)gtag("event","generate_lead")}catch(x){}}
function rqToApp(a){return new Promise(function(done){var timer=setTimeout(function(){done("no")},12000);
fetch(APP,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)})
.then(function(r){return r.ok?r.json():{}}).then(function(j){done(j.ok?(j.notified?"told":"saved"):"no")})
.catch(function(){done("no")}).then(function(){clearTimeout(timer)})})}
function rqByEmail(d){return fetch(EP,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(d)})
.then(function(r){return r.json().catch(function(){return{}}).then(function(j){var m=String(j.message||"");if(/activat/i.test(m))throw{activate:true};if(!r.ok||String(j.success)==="false")throw{reason:m||("status "+r.status)}})})}
f.addEventListener("submit",function(e){e.preventDefault();if(f.elements._honey&&f.elements._honey.value)return;
var t=rqT(),flow=RQ_FLOW[t],need={"rs-door":"door","rs-count":"count","rs-issue":"issue","rs-urgency":"urgency"};
for(var i=1;i<flow.length-1;i++){var id=flow[i];if(id==="rs-city"?!rqCity():!rqPick(need[id])){rqGo(i,true);rqMark(g(id),true);rqSay("Please answer this question.","err");return}}
var reach=rqPick("reach")||"Call me",bad=[],nm=g("rq-name"),ph=g("rqPhone"),em=g("rqEmail"),ad=g("rqAddr");
if(!nm.value.trim())bad.push(nm);
if(reach==="Email me"){if(!EM.test(em.value.trim()))bad.push(em)}else if(ph.value.replace(/\D/g,"").length<7)bad.push(ph);
if(t==="service"&&!ad.value.trim())bad.push(ad);
[nm,ph,em,ad].forEach(function(x){rqMark(x.closest("label"),bad.indexOf(x)>-1)});
if(bad.length){rqSay("Please fill in the highlighted fields.","err");bad[0].focus();return}
var d={"Request type":RQ[t].s};
if(t==="quote"){d["Door type"]=rqPick("door");d["Number of doors"]=rqPick("count")}
if(t==="service"){d["Problem"]=rqPick("issue");d["Urgency"]=rqPick("urgency");d["Site address"]=ad.value.trim()}
d["City"]=rqCity();d["Contact by"]=reach;d["Name"]=nm.value.trim();d["Phone"]=reach==="Email me"?"-":ph.value.trim();d["Email"]=reach==="Email me"?em.value.trim():"-";
d["Details"]=(f.querySelector("textarea").value.trim()||"-");
d._subject=RQ[t].s+" – "+rqCity()+" – Coastal Automatic Solutions website";d._template="table";d._captcha="false";if(reach==="Email me")d._replyto=em.value.trim();
btn.disabled=true;rqSay("Sending…");
rqToApp({id:rqSend,kind:t,name:nm.value.trim(),phone:reach==="Email me"?"":ph.value.trim(),email:reach==="Email me"?em.value.trim():"",reach:reach,city:rqCity(),address:t==="service"?ad.value.trim():"",
door:t==="quote"?rqPick("door"):"",count:t==="quote"?rqPick("count"):"",issue:t==="service"?rqPick("issue"):"",urgency:t==="service"?rqPick("urgency"):"",details:f.querySelector("textarea").value.trim()})
.then(function(got){if(got==="told")return;return rqByEmail(d).catch(function(err){if(got!=="saved")throw err})})
.then(function(){rqCount();rqSend=rqId();f.reset();f.querySelectorAll(".bad").forEach(function(x){x.classList.remove("bad")});g("rqType").value=t;
f.querySelectorAll('input[name="rqtype"]').forEach(function(r){r.checked=r.value===t});f.querySelector('input[name="reach"][value="Call me"]').checked=true;rqGo(0,false);
rqSay("Thanks, your request is in. We’ll be in touch within one business day. For emergencies, call 778-302-4774.","ok")})
.catch(function(err){if(err&&err.activate){rqSay("Almost set up: an activation email was just sent to "+TO+". Click Activate Form in it, then send this request again.","err");return}
try{console.warn("Request form error:",err&&err.reason?err.reason:err)}catch(x){}rqSay("Your request didn’t send. Please try again, call 778-302-4774, or email "+TO+".","err")})
.then(function(){btn.disabled=false})});
f.querySelector('input[name="reach"][value="Call me"]').checked=true;
/* start type from ?type= or #hash, and any planner text */
var q=(location.search.match(/[?&]type=(quote|service|consult)/)||[])[1]||(location.hash||"").slice(1);
if(!RQ[q])q="quote";g("rqType").value=q;
f.querySelectorAll('input[name="rqtype"]').forEach(function(r){r.checked=r.value===q});
var ta=f.querySelector("textarea"),pre="";try{pre=sessionStorage.getItem("plannerText")||"";sessionStorage.removeItem("plannerText")}catch(x){}
if(pre&&ta)ta.value=pre;
/* a planner has already answered "what kind of door" */
var made=/^Swing/.test(pre)?"Swing":/^(Sliding|Telescopic)/.test(pre)?"Sliding":"",kind=made&&q==="quote"&&f.querySelector('input[name="door"][value="'+made+'"]');if(kind)kind.checked=true;
rqGo(kind?2:(q!=="quote"||pre)?1:0,false);
})();
