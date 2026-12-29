/* Swing door planner on the Swing Door Solutions page. Draws the door as it is chosen, then hands a summary to the quote form. */
(function(){
var root=document.getElementById("swing-planner");if(!root)return;
function g(i){return document.getElementById(i)}
function all(q){return[].slice.call(root.querySelectorAll(q))}
var JOB={add:{n:"Opener for an existing door",h:"We fit an automatic opener to the door you have. We check the door, frame and power on site first."},
"new":{n:"New automatic door",h:"A new door and frame with the opener built in from the start."},
wash:{n:"Universal washroom door",h:"Opener, buttons, lock, “occupied” light and emergency call, set up to work together in the right order."},
free:{n:"Hands-free entrance",h:"Opens by itself when someone walks up. Good for busy entrances. It needs safety sensors and guide rails, so we’ve included them."}};
var MAT={alum:"Aluminum and glass",steel:"Steel",wood:"Wood",glass:"All-glass"};
var FIN={"Clear anodized":"#b9c2c9","Dark bronze anodized":"#5a4433","Black anodized":"#24282c","Painted":"#5d8197","Not sure":"#cdd5dc"};
var NS="Not sure",st={job:"add",leaves:"single",w:"36",hinge:"left",mat:"alum"};
var INC={wash:["Outside button","Inside lock button","Electric lock","“Occupied” light","Emergency call"],free:["Door safety sensors","Guide rails"]};
function on(v){var x=root.querySelector('input[value="'+v+'"]');return!!x&&x.checked&&!x.closest("label").hidden}
function picked(box){return all("#"+box+" input").filter(function(x){return x.checked&&!x.closest("label").hidden}).map(function(x){return x.value})}
/* true when the customer keeps the door they have, so the finish is only for the opener */
function keep(){return st.job==="add"||(st.job!=="new"&&g("swThere").value==="Yes, keep the door")}
function btn(){return on("Push plates")||on("Touchless wave switches")}

/* Which choices make sense for this kind of door */
function rules(){
var free=st.job==="free",wash=st.job==="wash";
if(wash)st.leaves="single";
g("swLeaves").hidden=wash;g("swHinge").hidden=st.leaves==="pair";g("swThereL").hidden=!(free||wash);
var m=g("swMotion");m.closest("label").hidden=!free;m.checked=free;m.disabled=true;
[["swSafe",free],["swRail",free]].forEach(function(p){var x=g(p[0]);if(p[1]){if(!x.disabled)x.dataset.was=x.checked?"1":"";x.checked=true;x.disabled=true}else if(x.disabled){x.disabled=false;x.checked=x.dataset.was==="1"}});
g("swLock").closest("label").hidden=wash;g("swRail").closest("label").hidden=wash;
g("swFire").closest("label").hidden=st.mat==="glass"||st.mat==="alum";
g("swStyleL").hidden=!on("Push plates");g("swWhereL").hidden=!btn();
g("swFinL").firstChild.nodeValue=keep()?"Finish of the opener":"Finish of the frame and opener";
g("swHelp").textContent=JOB[st.job].h;
g("swInc").hidden=!wash;
g("swGlass").hidden=st.mat!=="glass"}

function rows(){
var pair=st.leaves==="pair",free=st.job==="free",wash=st.job==="wash",r=[];
r.push(["Door",(pair?"Pair of doors":"Single door")+(st.w===NS?", width not sure":", "+st.w+"″ wide"+(pair?" each":""))]);
if(!pair)r.push(["Hinges",st.hinge===NS?NS:(st.hinge==="left"?"Left":"Right")+", seen from outside"]);
r.push(["Swings",g("swDir").value]);
if(free||wash)r.push(["Door there now",g("swThere").value]);
r.push(["Door material",MAT[st.mat]]);
r.push([keep()?"Opener finish":"Frame and opener finish",g("swFin").value]);
var a=picked("swAct");r.push(["Opens with",a.length?a.join(", "):"Not chosen, please recommend"]);
if(on("Push plates"))r.push(["Push plate style",g("swStyle").value]);
if(btn())r.push(["Buttons go",g("swWhere").value]);
if(INC[st.job])r.push(["Included",INC[st.job].join(", ")]);
var e=picked("swExt").filter(function(x){return!(free&&(x==="Door safety sensors"||x==="Guide rails"))});
r.push(["Extras",e.length?e.join(", "):"None selected"]);
return r}
function tech(){var free=st.job==="free",r=[["Opener type",free?"Full energy":"Low energy (knowing act)"],["Standard",free?"ANSI/BHMA A156.10":"ANSI/BHMA A156.19"]];
if(st.w!==NS)r.push(["Door width",st.w+"″ ("+Math.round(+st.w*25.4)+" mm)"+(st.leaves==="pair"?" each":"")]);return r}
function dl(r){return r.map(function(x){return"<dt>"+x[0]+"</dt><dd>"+x[1]+"</dd>"}).join("")}

/* The picture: a front view, seen from outside. 2.4 units to the inch. */
var S=2.4,F=300,CX=210,INK="#052748",ACC="#2a7a8f";
function R(x,y,w,h,f,more){return'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+f+'" '+(more||"")+"/>"}
function T(x,y,t,a){return'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="'+(a||"middle")+'">'+t+"</text>"}
function L(x1,y1,x2,y2,c,w){return'<path d="M'+x1.toFixed(1)+" "+y1.toFixed(1)+"L"+x2.toFixed(1)+" "+y2.toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||1)+'" fill="none"/>'}
function leaf(x,w,h,hinge,fin){
var y=F-h,s="",out='stroke="'+INK+'" stroke-opacity=".45" stroke-width="1"';
if(st.mat==="alum"){s+=R(x,y,w,h,fin,out)+R(x+8,y+9,w-16,h-33,"url(#swG)",out)}
else if(st.mat==="glass"){s+=R(x,y,w,h,"url(#swG)",out)+R(x,y,w,7,fin,out)+R(x,F-9,w,9,fin,out)}
else if(st.mat==="wood"){s+=R(x,y,w,h,"#b07d4f",out);for(var i=1;i<6;i++)s+='<path d="M'+(x+w*i/6).toFixed(1)+" "+(y+3)+"q"+(i%2?3:-3)+" "+(h/2).toFixed(0)+" 0 "+(h-6).toFixed(0)+'" stroke="#8a5d36" stroke-opacity=".55" fill="none"/>'}
else{s+=R(x,y,w,h,"#8d9aa6",out)+(st.job==="wash"?"":R(hinge==="left"?x+w-30:x+14,y+28,16,58,"url(#swG)",out))}
var hx=hinge==="left"?x:x+w-3;if(st.mat!=="glass")[16,h/2-7,h-32].forEach(function(d){s+=R(hx,y+d,3,14,INK)});
var px=hinge==="left"?x+w-13:x+9;
s+=st.job==="wash"?R(px-1,F-94,6,17,"#eef3f7",out)+R(hinge==="left"?px-11:px+1,F-88,15,4,"#eef3f7",out):'<rect x="'+px+'" y="'+(F-122)+'" width="4" height="50" rx="2" fill="#eef3f7" '+out+"/>";
if(on("Door safety sensors"))s+=R(x+7,y+3,w-14,5,INK,'rx="2"');
if(on("Electric lock or strike"))s+=R(hinge==="left"?x+w-7:x+1,F-66,6,14,ACC);
return s}
function plate(x,y){ /* push plate */
var k=g("swStyle").value,o='stroke="'+INK+'" stroke-width="1.2"';
var icon='<g fill="none" stroke="'+ACC+'" stroke-width="1.7" stroke-linecap="round"><path d="M'+(x-1)+" "+(y-4)+"v5h4l2 4"+'"/><path d="M'+(x-3)+" "+(y-1)+"a4 4 0 1 0 4.6 5.4"+'"/></g><circle cx="'+(x-1)+'" cy="'+(y-6.4)+'" r="1.5" fill="'+ACC+'"/>';
if(/^Tall/.test(k))return R(x-7,y-10,14,86,"#dfe5ea",o+' rx="2"')+icon;
return(/^Square/.test(k)?R(x-11,y-11,22,22,"#dfe5ea",o+' rx="2"'):'<circle cx="'+x+'" cy="'+y+'" r="11.5" fill="#dfe5ea" '+o+"/>")+icon}
function wave(x,y){return R(x-10,y-11,20,22,"#24282c",'rx="3" stroke="'+INK+'"')+'<g fill="none" stroke="#7fc0d0" stroke-width="1.6" stroke-linecap="round"><path d="M'+(x-5)+" "+(y+4)+"a7 7 0 0 1 10 0M"+(x-2.5)+" "+(y+6.5)+"a3.5 3.5 0 0 1 5 0M"+(x-7)+" "+(y+1)+'a10 10 0 0 1 14 0"/></g>'}
function draw(){
var pair=st.leaves==="pair",n=pair?2:1,lw=(st.w===NS?36:+st.w)*S*(pair?.86:1),h=84*S*.96,W=lw*n,x=CX-W/2,top=F-h,fin=FIN[g("swFin").value]||"#cdd5dc",body=keep()?FIN["Clear anodized"]:fin;
var frame=!keep()?fin:st.mat==="wood"?"#8a5d36":st.mat==="steel"?"#71808d":body;
var hin=st.hinge==="right"?"right":"left",sd=pair||hin==="left"?1:-1,edge=sd>0?x+W+6:x-6,s="";
s+='<defs><linearGradient id="swG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f4f8"/><stop offset=".5" stop-color="#bfe0ea"/><stop offset="1" stop-color="#dceff5"/></linearGradient></defs>';
s+=R(-600,-100,1620,F+100,"#f3f6f9")+R(-600,F,1620,150,"#d5dee6")+L(-600,F,1020,F,INK,1.5);
s+=R(x-6,top-6,W+12,h+6,frame,'stroke="'+INK+'" stroke-opacity=".5"');
if(pair)s+=leaf(x,lw,h,"left",body)+leaf(x+lw,lw,h,"right",body);else s+=leaf(x,lw,h,hin,body);
/* opener */
s+=R(x-6,top-24,W+12,18,fin,'stroke="'+INK+'" stroke-width="1.2"');
var lab=[];
if(st.job==="free"){s+='<path d="M'+(CX-12)+" "+(top-8)+"L"+(CX-W*.62).toFixed(1)+" "+F+"H"+(CX+W*.62).toFixed(1)+"L"+(CX+12)+" "+(top-8)+'Z" fill="#7fc0d0" fill-opacity=".2"/>'+R(CX-16,top-20,32,10,"#24282c",'rx="4"')}
/* washroom lights */
if(st.job==="wash"){var ox=sd>0?x+W+16:x-16-66;s+=R(ox,top-22,66,17,"#b3372b",'rx="2"')+'<text x="'+(ox+33)+'" y="'+(top-9.6)+'" text-anchor="middle" style="fill:#fff;font-size:9.5px;letter-spacing:.06em">OCCUPIED</text>';
var ex=sd>0?x-50:x+W+50;s+='<path d="M'+(ex-9)+" "+(top-6)+"a9 10 0 0 1 18 0z"+'" fill="#e08a2c" stroke="'+INK+'"/>'+T(ex,top+9,"Emergency")+T(ex,top+21,"light")}
/* guide rails either side of the opening */
if(on("Guide rails"))[x-12,x+W+12].forEach(function(rx,i){var d=i?14:-14;s+='<g stroke="'+INK+'" stroke-width="3" fill="none"><path d="M'+rx+" "+F+"V"+(F-72)+"L"+(rx+d)+" "+(F-64)+"V"+(F+12)+'"/><path d="M'+rx+" "+(F-36)+"L"+(rx+d)+" "+(F-27)+'" stroke-width="2"/></g>'});
/* buttons */
var post=/post/.test(g("swWhere").value),off=on("Guide rails")?54:44,bx=edge+sd*off,by=F-96,tall=/^Tall/.test(g("swStyle").value),pp=on("Push plates"),wv=on("Touchless wave switches");
if(post&&(pp||wv))s+=R(bx-14,by-(pp&&wv&&!tall?46:20),28,F-by+(pp&&wv&&!tall?46:20)+8,"#c3cad0",'stroke="'+INK+'" rx="2"');
if(pp)s+=plate(bx,by);if(wv)s+=wave(bx,pp?by-28:by);
var ty=by-(pp&&wv?48:20)-(post?8:0);
if(pp||wv)s+=T(bx,ty,pp&&wv?"Buttons":wv?"Wave switch":"Push plate");
/* card reader and key switch on the wall, on the other side of the door */
var cx=(sd>0?x-6:x+W+6)-sd*(on("Guide rails")?58:46),cy=F-96;
if(on("Card reader")){s+=R(cx-7,cy-13,14,24,"#24282c",'rx="2"')+R(cx-3,cy-9,6,3,"#58c08a")+T(cx,cy-20,"Card reader");cy+=30}
if(on("Key switch")){s+=R(cx-8,cy-8,16,16,"#dfe5ea",'stroke="'+INK+'" rx="1"')+'<circle cx="'+cx+'" cy="'+(cy-1)+'" r="3" fill="'+INK+'"/>'+R(cx-1,cy,2,5,INK)+T(cx,cy+21,"Key switch")}
s+=T(CX,top-32,st.job==="free"?"Opener and motion sensor":"Opener");
/* width */
var dy=F+20;s+=L(x,dy,x+W,dy,INK,1)+L(x,dy-5,x,dy+5,INK,1)+L(x+W,dy-5,x+W,dy+5,INK,1);if(pair)s+=L(CX,dy-5,CX,dy+5,INK,1);
s+=T(CX,dy+17,st.w===NS?"Width to be measured":pair?"2 × "+st.w+"″":st.w+"″");
g("swSvg").innerHTML=s;
var what=JOB[st.job].n+", "+(pair?"pair of doors":"single door")+", "+MAT[st.mat].toLowerCase();
g("swSvg").setAttribute("aria-label","Drawing: "+what);
var d=g("swDir").value;g("swCap").textContent="Seen from outside"+(d===NS?"":d==="Out, toward you"?" · opens toward you":" · opens away from you")+(st.hinge===NS&&!pair?" · hinge side to be confirmed":"")+". For planning only, not to scale."}

function render(){rules();
all(".pl-seg").forEach(function(sg){[].forEach.call(sg.querySelectorAll("button"),function(b){var y=b.dataset.v===st[sg.dataset.k];b.classList.toggle("on",y);b.setAttribute("aria-pressed",y?"true":"false")})});
g("swT").textContent=JOB[st.job].n;g("swD").innerHTML=dl(rows());g("swTech").innerHTML=dl(tech());
g("swGuide").href=st.job==="free"?"/ansi-bhma-a156-10-full-energy-doors.html":"/ansi-bhma-a156-19-low-energy-doors.html";
draw()}
all(".pl-seg").forEach(function(sg){sg.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st[sg.dataset.k]=b.dataset.v;render()})});
all("select,input").forEach(function(x){x.addEventListener("input",render);x.addEventListener("change",render)});
g("swSend").addEventListener("click",function(){
var t="Swing door planner\n"+JOB[st.job].n+"\n"+rows().concat(tech().slice(0,2)).map(function(r){return r[0]+": "+r[1]}).join("\n");
try{sessionStorage.setItem("plannerText",t)}catch(x){}location.href="/request-a-quote.html"});
var q=(location.search.match(/[?&]door=(add|new|wash|free)\b/)||[])[1];if(q)st.job=q;
render();
})();
