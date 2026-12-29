/* Swing door planner on the Swing Door Solutions page. Draws the door as it is chosen, then hands a summary to the quote form. */
(function(){
var root=document.getElementById("swing-planner");if(!root)return;
function g(i){return document.getElementById(i)}
function all(q){return[].slice.call(root.querySelectorAll(q))}
var JOB={add:{n:"Opener for an existing door",h:"We fit an automatic opener to the door you have. We check the door, frame and power on site first."},
"new":{n:"New automatic door",h:"A new door and frame with the opener built in from the start."},
wash:{n:"Universal washroom door",h:"Buttons inside and out, a lock button, and a light that shows when the washroom is in use, all set up to work together."},
free:{n:"Hands-free entrance",h:"Opens by itself when someone walks up. Good for busy entrances. It needs safety sensors and guide rails, so we’ve included them."}};
var MAT={alum:"Aluminum and glass",steel:"Steel",wood:"Wood",glass:"All-glass"};
var FIN={"Clear anodized":"#b9c2c9","Dark bronze anodized":"#5a4433","Black anodized":"#24282c","Painted":"#5d8197","Not sure":"#cdd5dc"};
var NS="Not sure",st={job:"add",leaves:"single",w:"36",hinge:NS,mat:"alum",pkg:"push",busy:"mid",wind:NS,tight:NS};
/* Washroom packages: what goes outside, and what goes inside */
var PKG={push:{n:"Push button",h:"Simple and familiar. A separate sign lights up when the washroom is in use.",out:"Push plate to open, sign that lights up when occupied",ins:"Push plate to open, red push-to-lock button"},
lit:{n:"Lit push plates",h:"The plates light up around the edge: green when the washroom is free, red when it’s locked.",out:"Lit push plate, green when free and red when occupied",ins:"Lit double plate, push to open and push to lock"},
wave:{n:"Touchless",h:"Nothing to touch. Wave a hand to open and to lock.",out:"Wave-to-open switch, green when free and red when occupied",ins:"Wave-to-open switch, lit wave-to-lock switch"},
col:{n:"Tall column switches",h:"Long bars that work with a hand, elbow, knee or footrest. They mount on the wall.",out:"Tall push-to-open bar with light and sign",ins:"Tall push-to-open bar, red push-to-lock bar with light"}};
var OP={slim:{n:"Slim opener",t:"Low energy (knowing act)",H:8},low:{n:"Low energy opener",t:"Low energy (knowing act)",H:16},heavy:{n:"Heavy-duty opener",t:"Heavy duty",H:20}};
/* Which opener suits the spot, and why */
function opener(){
if(st.job==="free")return{k:"heavy",w:"Hands-free entrances need a stronger, faster opener that works with sensors."};
if(st.busy==="high")return{k:"heavy",w:"Built for doors that are used all day. If most people have their hands full, look at the hands-free entrance too."};
if(st.wind==="yes")return{k:"low",w:"It cushions the door when the wind catches it, which protects the door and the opener."+(st.tight==="yes"?" We’ll measure the space above the door first.":"")};
if(st.tight==="yes")return{k:"slim",w:"Only 3″ high, so it fits where there isn’t much room above the door."};
return{k:"low",w:"A good all-round choice. The door still opens easily by hand."}}
/* Sizes and finishes that aren't standard, for us to confirm */
function confirm(){var r=[],f=g("swFin").value,p=st.leaves==="pair";
if(st.w==="42")r.push("42″ width");if(p&&st.w==="48")r.push("48″ pair");
if(/^(Black|Painted)/.test(f)||(p&&/^Dark/.test(f)))r.push(f.toLowerCase()+" finish"+(p&&/^Dark/.test(f)?" on a pair":""));return r}
function on(v){if(st.job==="wash"&&/^(Push plates|Touchless|Motion|Remote|Key|Card)/.test(v))return false;var x=root.querySelector('input[value="'+v+'"]');return!!x&&x.checked&&!x.closest("label").hidden}
function picked(box){return all("#"+box+" input").filter(function(x){return x.checked&&!x.closest("label").hidden}).map(function(x){return x.value})}
/* true when the customer keeps the door they have, so the finish is only for the opener */
function keep(){return st.job==="add"||(st.job!=="new"&&g("swThere").value==="Yes, keep the door")}
function btn(){return on("Push plates")||on("Touchless wave switches")}

/* Which choices make sense for this kind of door */
function rules(){
var free=st.job==="free",wash=st.job==="wash";
if(wash)st.leaves="single";
g("swLeaves").hidden=wash;g("swHinge").hidden=st.leaves==="pair";g("swThereL").hidden=!(free||wash);
g("swActBox").hidden=wash;g("swPkgBox").hidden=!wash;g("swH4").textContent=wash?"Washroom package":"How it opens";
g("swPkgHelp").textContent=PKG[st.pkg].h;g("swMountL").hidden=st.pkg==="col";g("swColL").hidden=g("swColWL").hidden=st.pkg!=="col";
var m=g("swMotion");m.closest("label").hidden=!free;m.checked=free;m.disabled=true;
[["swSafe",free],["swRail",free]].forEach(function(p){var x=g(p[0]);if(p[1]){if(!x.disabled)x.dataset.was=x.checked?"1":"";x.checked=true;x.disabled=true}else if(x.disabled){x.disabled=false;x.checked=x.dataset.was==="1"}});
g("swLock").closest("label").hidden=wash;g("swRail").closest("label").hidden=wash;g("swHelpCall").closest("label").hidden=!wash;g("swInc").hidden=!wash;
g("swFire").closest("label").hidden=st.mat==="glass"||st.mat==="alum";
g("swStyleL").hidden=!on("Push plates");g("swWhereL").hidden=!btn();
g("swFinL").firstChild.nodeValue=keep()?"Finish of the opener":"Finish of the frame and opener";
g("swHelp").textContent=JOB[st.job].h;g("swGlass").hidden=st.mat!=="glass";
g("swSpot").hidden=free;var o=opener();g("swOpN").textContent=OP[o.k].n;g("swOpW").textContent=o.w;
var c=confirm();g("swConf").hidden=!c.length;g("swConf").textContent=c.length?"We’ll confirm: "+c.join(", ")+". It isn’t one of our standard choices, so it may take longer.":""}

function rows(){
var pair=st.leaves==="pair",free=st.job==="free",wash=st.job==="wash",r=[];
r.push(["Door",(pair?"Pair of doors":"Single door")+(st.w===NS?", width not sure":", "+st.w+"″ wide"+(pair?" each":""))]);
if(!pair)r.push(["Hinges",st.hinge===NS?NS:(st.hinge==="left"?"Left":"Right")+", seen from outside"]);
r.push(["Swings",g("swDir").value]);
if(free||wash)r.push(["Door there now",g("swThere").value]);
r.push(["Door material",MAT[st.mat]]);
r.push([keep()?"Opener finish":"Frame and opener finish",g("swFin").value]);
if(wash){var k=PKG[st.pkg];r.push(["Package",k.n]);r.push(["Outside",k.out]);r.push(["Inside",k.ins]);
r.push(st.pkg==="col"?["Column style",g("swCol").value+", "+g("swColW").value.toLowerCase()]:["Plates and buttons",g("swMount").value])}
else{var a=picked("swAct");r.push(["Opens with",a.length?a.join(", "):"Not chosen, please recommend"]);
if(on("Push plates"))r.push(["Push plate style",g("swStyle").value]);
if(btn())r.push(["Buttons go",g("swWhere").value])}
if(free)r.push(["Included","Door safety sensors, guide rails"]);
r.push(["Suggested opener",OP[opener().k].n]);
if(!free)r.push(["The spot",{low:"Quiet",mid:"Steady use",high:"Very busy"}[st.busy]+(st.wind==="yes"?", windy":st.wind===NS?", wind not sure":"")+(st.tight==="yes"?", tight space above the door":st.tight===NS?", space above not sure":"")]);
var e=picked("swExt").filter(function(x){return!(free&&(x==="Door safety sensors"||x==="Guide rails"))});
r.push(["Extras",e.length?e.join(", "):"None selected"]);
var c=confirm();if(c.length)r.push(["To confirm",c.join(", ")]);
return r}
function tech(){var free=st.job==="free",o=opener().k,pair=st.leaves==="pair",dir=g("swDir").value;
var r=[["Opener type",free?"Full energy":OP[o].t],["Standard",free?"ANSI/BHMA A156.10":o==="heavy"?"To be confirmed with the setup":"ANSI/BHMA A156.19"]];
if(st.w!==NS)r.push(["Door width",st.w+"″ ("+Math.round(+st.w*25.4)+" mm)"+(pair?" each":"")]);
var len=pair?(st.w==="36"?75.5:0):st.w==="36"?39.5:st.w==="48"?51.5:0;
r.push(["Opener length",len?Math.floor(len)+"-1/2″ ("+Math.round(len*25.4)+" mm)":"To be confirmed"]);
if(/^Out/.test(dir))r.push(["Frame depth (reveal)",o==="slim"?"Up to 12″":"Up to 6″"]);
return r}
function dl(r){return r.map(function(x){return"<dt>"+x[0]+"</dt><dd>"+x[1]+"</dd>"}).join("")}

/* The picture: a front view, seen from outside. 2.4 units to the inch. */
var S=2.4,F=300,CX=210,INK="#052748",ACC="#2a7a8f";
function R(x,y,w,h,f,more){return'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+f+'" '+(more||"")+"/>"}
function T(x,y,t,a){return'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="'+(a||"middle")+'">'+t+"</text>"}
function L(x1,y1,x2,y2,c,w){return'<path d="M'+x1.toFixed(1)+" "+y1.toFixed(1)+"L"+x2.toFixed(1)+" "+y2.toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||1)+'" fill="none"/>'}
var GLASS='<defs><linearGradient id="swG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f7fb"/><stop offset=".42" stop-color="#b3dbe8"/><stop offset=".5" stop-color="#d3edf5"/><stop offset=".58" stop-color="#b3dbe8"/><stop offset="1" stop-color="#d9f0f7"/></linearGradient></defs>',WALL=R(-600,-100,1620,F+100,"#f3f6f9")+R(-600,F,1620,150,"#d5dee6")+L(-600,F,1020,F,INK,1.5);
function leaf(x,w,h,hinge,fin){
var y=F-h,s="",out='stroke="'+INK+'" stroke-opacity=".45" stroke-width="1"';
if(st.mat==="alum"){s+=R(x,y,w,h,fin,out)+R(x+8,y+9,w-16,h-33,"url(#swG) #cfe8f0",out)}
else if(st.mat==="glass"){s+=R(x,y,w,h,"url(#swG) #cfe8f0",out)+R(x,y,w,7,fin,out)+R(x,F-9,w,9,fin,out)}
else if(st.mat==="wood"){s+=R(x,y,w,h,"#b07d4f",out);for(var i=1;i<6;i++)s+='<path d="M'+(x+w*i/6).toFixed(1)+" "+(y+3)+"q"+(i%2?3:-3)+" "+(h/2).toFixed(0)+" 0 "+(h-6).toFixed(0)+'" stroke="#8a5d36" stroke-opacity=".55" fill="none"/>'}
else{s+=R(x,y,w,h,"#8d9aa6",out)+(st.job==="wash"?"":R(hinge==="left"?x+w-30:x+14,y+28,16,58,"url(#swG) #cfe8f0",out))}
var hx=hinge==="left"?x:x+w-3;if(st.mat!=="glass")[16,h/2-7,h-32].forEach(function(d){s+=R(hx,y+d,3,14,INK)});
var px=hinge==="left"?x+w-13:x+9;
s+=st.job==="wash"?R(px-1,F-94,6,17,"#eef3f7",out)+R(hinge==="left"?px-11:px+1,F-88,15,4,"#eef3f7",out):'<rect x="'+px+'" y="'+(F-122)+'" width="4" height="50" rx="2" fill="#eef3f7" '+out+"/>";
if(on("Door safety sensors"))s+=R(x+7,y+3,w-14,5,INK,'rx="2"');
if(on("Electric lock or strike"))s+=R(hinge==="left"?x+w-7:x+1,F-66,6,14,ACC);
return s}
function chair(x,y,c){return'<g fill="none" stroke="'+c+'" stroke-width="1.7" stroke-linecap="round"><path d="M'+(x-1)+" "+(y-4)+"v5h4l2 4"+'"/><path d="M'+(x-3)+" "+(y-1)+"a4 4 0 1 0 4.6 5.4"+'"/></g><circle cx="'+(x-1)+'" cy="'+(y-6.4)+'" r="1.5" fill="'+c+'"/>'}
function plate(x,y){ /* push plate */
var k=g("swStyle").value,o='stroke="'+INK+'" stroke-width="1.2"';
var icon=chair(x,y,ACC);
if(/^Tall/.test(k))return R(x-7,y-10,14,86,"#dfe5ea",o+' rx="2"')+icon;
return(/^Square/.test(k)?R(x-11,y-11,22,22,"#dfe5ea",o+' rx="2"'):'<circle cx="'+x+'" cy="'+y+'" r="11.5" fill="#dfe5ea" '+o+"/>")+icon}
function wave(x,y){return R(x-10,y-11,20,22,"#24282c",'rx="3" stroke="'+INK+'"')+'<g fill="none" stroke="#7fc0d0" stroke-width="1.6" stroke-linecap="round"><path d="M'+(x-5)+" "+(y+4)+"a7 7 0 0 1 10 0M"+(x-2.5)+" "+(y+6.5)+"a3.5 3.5 0 0 1 5 0M"+(x-7)+" "+(y+1)+'a10 10 0 0 1 14 0"/></g>'}
/* The washroom: the door from outside, with the inside parts in a panel beside it, joined by a line */
function washroom(){
var h=84*S*.96,lw=(st.w===NS?36:+st.w)*S,right=st.hinge!=="right",sd=right?1:-1,cx=right?158:262,x=cx-lw/2,top=F-h,edge=right?x+lw+6:x-6;
var fin=FIN[g("swFin").value]||"#cdd5dc",body=keep()?FIN["Clear anodized"]:fin,frame=!keep()?fin:st.mat==="wood"?"#8a5d36":st.mat==="steel"?"#71808d":body;
var help=g("swHelpCall").checked,oh=OP[opener().k].H,GR="#2f9e5b",RD="#c0392b",P="#dfe5ea",bx=edge+sd*30,by=F-100,col=st.pkg==="col";
var surf=/box/.test(g("swMount").value),s=GLASS+WALL;
function sq(px,py,w,h2,lit){return(lit?R(px-w/2-3.5,py-h2/2-3.5,w+7,h2+7,lit,'rx="4"'):"")+(surf&&!col?R(px-w/2-(lit?5.5:2.5),py-h2/2-(lit?5.5:2.5),w+(lit?11:5),h2+(lit?11:5),"none",'rx="4" stroke="'+INK+'" stroke-width="1.6"'):"")+R(px-w/2,py-h2/2,w,h2,P,'stroke="'+INK+'" rx="2"')}
function wc(px,py,c){return chair(px,py,c||ACC)}
function lock(px,py){return'<g fill="none" stroke="'+RD+'" stroke-width="1.8">'+'<path d="M'+(px-3.5)+" "+(py-1)+"v-3a3.5 3.5 0 0 1 7 0v3"+'"/></g>'+R(px-5,py-1,10,8,RD,'rx="1"')}
function eye(px,py,lit){return'<circle cx="'+px+'" cy="'+py+'" r="6.5" fill="#24282c" stroke="'+(lit||"#8b98a3")+'" stroke-width="2.5"/>'}
function bar(px,py,len,isLock,lit){return R(px-7.5,py,15,len,P,'stroke="'+INK+'" rx="3"')+R(px-7.5,py,15,5,"#24282c",'rx="2"')+R(px-7.5,py+len-5,15,5,"#24282c",'rx="2"')+(lit?'<circle cx="'+px+'" cy="'+(py+13)+'" r="3.2" fill="'+lit+'"/>':"")+(isLock?lock(px,py+len*.4):wc(px,py+len*.4+3))}
function sign(px,py){return R(px-15,py-5,30,10,"#fff",'stroke="'+INK+'" stroke-width=".8" rx="1.5"')+R(px-12,py-3,24,2,RD)+R(px-12,py+1,24,2,GR)}
s+=R(x-6,top-6,lw+12,h+6,frame,'stroke="'+INK+'" stroke-opacity=".5"')+leaf(x,lw,h,right?"left":"right",body);
s+=R(x-6,top-6-oh,lw+12,oh,fin,'stroke="'+INK+'" stroke-width="1.2"')+T(cx,top-14-oh,OP[opener().k].n);
/* outside switch */
if(st.pkg==="push")s+=sq(bx,by,22,22)+wc(bx,by)+sq(bx,by-31,15,20)+R(bx-5,by-36,10,10,GR);
if(st.pkg==="lit")s+=sq(bx,by,22,22,GR)+wc(bx,by)+sign(bx,by-25);
if(st.pkg==="wave")s+=sq(bx,by,24,22)+eye(bx,by,GR)+sign(bx,by-24);
if(col)s+=bar(bx,F-104,86,false,GR)+sign(bx,F-112);
s+=T(bx,col?F-123:by-(st.pkg==="push"?48:36),"Outside");
/* inside panel */
var pw=112,px=right?292:16,py=66,ph=F-py-12,ly=top+30,dot=right?x+lw-22:x+22;
s+='<path d="M'+dot+" "+ly+"H"+(right?px:px+pw)+'" stroke="'+ACC+'" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/><circle cx="'+dot+'" cy="'+ly+'" r="4.5" fill="'+ACC+'" stroke="#fff" stroke-width="1.5"/>';
s+=R(px,py,pw,ph,"#fff",'stroke="'+ACC+'" stroke-width="1.6" rx="6"')+'<text x="'+(px+pw/2)+'" y="'+(py+19)+'" text-anchor="middle" style="fill:'+ACC+'">Inside</text>';
var ix=px+27,tx=px+48,y1=py+58,y2=py+(help?106:122);
function two(yy,a,b2){return T(tx,yy-2,a,"start")+T(tx,yy+13,b2,"start")}
if(st.pkg==="push")s+=sq(ix,y1,26,26)+wc(ix,y1+1)+two(y1,"Push to","open")+sq(ix,y2,22,28)+'<circle cx="'+ix+'" cy="'+(y2+3)+'" r="7.5" fill="'+RD+'"/>'+two(y2,"Push to","lock");
if(st.pkg==="wave")s+=sq(ix,y1,28,24)+eye(ix,y1)+two(y1,"Wave to","open")+sq(ix,y2,22,28)+eye(ix,y2,GR)+two(y2,"Wave to","lock");
if(st.pkg==="lit"){var q=px+pw/2,yy=py+(help?72:86);s+=R(q-32,yy-26,64,52,GR,'rx="5"')+(surf?R(q-35,yy-29,70,58,"none",'rx="6" stroke="'+INK+'" stroke-width="1.6"'):"")+R(q-28,yy-22,27,44,P,'stroke="'+INK+'" rx="2"')+R(q+1,yy-22,27,44,P,'stroke="'+INK+'" rx="2"')+wc(q-14.5,yy)+lock(q+14.5,yy-1)+T(q-22,yy+44,"Open")+T(q+22,yy+44,"Lock")}
if(col){var L2=help?92:128;s+=bar(px+34,py+30,L2,false)+bar(px+78,py+30,L2,true,GR)+T(px+34,py+L2+46,"Open")+T(px+78,py+L2+46,"Lock")}
if(help){var hy=F-40;s+=R(ix-12,hy-14,24,28,RD,'rx="3" stroke="'+INK+'"')+'<circle cx="'+ix+'" cy="'+hy+'" r="7" fill="#fff"/><path d="M'+(ix-3.5)+" "+hy+"h7M"+ix+" "+(hy-3.5)+'v7" stroke="'+RD+'" stroke-width="2.2"/>'+two(hy,"Help","call");
var ex=right?x-42:x+lw+42;s+='<path d="M'+(ex-9)+" "+(top+6)+'a9 10 0 0 1 18 0z" fill="#e08a2c" stroke="'+INK+'"/>'+T(ex,top+22,"Help")+T(ex,top+38,"light")}
var dy=F+20;s+=L(x,dy,x+lw,dy,INK,1)+L(x,dy-5,x,dy+5,INK,1)+L(x+lw,dy-5,x+lw,dy+5,INK,1)+T(cx,dy+17,st.w===NS?"Width to be measured":st.w+"″");
finish(s)}
function draw(){
if(st.job==="wash"){washroom();return}
var pair=st.leaves==="pair",n=pair?2:1,lw=(st.w===NS?36:+st.w)*S*(pair?.86:1),h=84*S*.96,W=lw*n,x=CX-W/2,top=F-h,fin=FIN[g("swFin").value]||"#cdd5dc",body=keep()?FIN["Clear anodized"]:fin;
var frame=!keep()?fin:st.mat==="wood"?"#8a5d36":st.mat==="steel"?"#71808d":body;
var hin=st.hinge==="right"?"right":"left",sd=pair||hin==="left"?1:-1,edge=sd>0?x+W+6:x-6,s="";
s+=GLASS+WALL;
s+=R(x-6,top-6,W+12,h+6,frame,'stroke="'+INK+'" stroke-opacity=".5"');
if(pair)s+=leaf(x,lw,h,"left",body)+leaf(x+lw,lw,h,"right",body);else s+=leaf(x,lw,h,hin,body);
/* opener */
var oh=OP[opener().k].H;s+=R(x-6,top-6-oh,W+12,oh,fin,'stroke="'+INK+'" stroke-width="1.2"');
var lab=[];
if(st.job==="free"){s+='<path d="M'+(CX-12)+" "+(top-8)+"L"+(CX-W*.62).toFixed(1)+" "+F+"H"+(CX+W*.62).toFixed(1)+"L"+(CX+12)+" "+(top-8)+'Z" fill="#7fc0d0" fill-opacity=".2"/>'+R(CX-16,top-21,32,10,"#24282c",'rx="4"')}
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
s+=T(CX,top-14-oh,st.job==="free"?"Opener and motion sensor":OP[opener().k].n);
/* width */
var dy=F+20;s+=L(x,dy,x+W,dy,INK,1)+L(x,dy-5,x,dy+5,INK,1)+L(x+W,dy-5,x+W,dy+5,INK,1);if(pair)s+=L(CX,dy-5,CX,dy+5,INK,1);
s+=T(CX,dy+17,st.w===NS?"Width to be measured":pair?"2 × "+st.w+"″":st.w+"″");
finish(s)}
function finish(s){var pair=st.leaves==="pair";
g("swSvg").innerHTML=s;
var what=JOB[st.job].n+", "+(pair?"pair of doors":"single door")+", "+MAT[st.mat].toLowerCase();
g("swSvg").setAttribute("aria-label","Drawing: "+what);
var d=g("swDir").value;g("swCap").textContent="Seen from outside"+(d===NS?"":d==="Out, toward you"?" · opens toward you":" · opens away from you")+(st.hinge===NS&&!pair?" · hinge side to be confirmed":"")+". For planning only, not to scale."}

function render(){rules();
all(".pl-seg").forEach(function(sg){[].forEach.call(sg.querySelectorAll("button"),function(b){var y=b.dataset.v===st[sg.dataset.k];b.classList.toggle("on",y);b.setAttribute("aria-pressed",y?"true":"false")})});
g("swT").textContent=JOB[st.job].n;g("swD").innerHTML=dl(rows());g("swTech").innerHTML=dl(tech());
g("swGuide").href=st.job==="free"||opener().k==="heavy"?"/ansi-bhma-a156-10-full-energy-doors.html":"/ansi-bhma-a156-19-low-energy-doors.html";
draw()}
all(".pl-seg").forEach(function(sg){sg.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st[sg.dataset.k]=b.dataset.v;render()})});
all("select,input").forEach(function(x){x.addEventListener("input",render);x.addEventListener("change",render)});
g("swSend").addEventListener("click",function(){
var t="Swing door planner\n"+JOB[st.job].n+"\n"+rows().concat(tech().slice(0,2)).map(function(r){return r[0]+": "+r[1]}).join("\n");
try{sessionStorage.setItem("plannerText",t)}catch(x){}location.href="/request-a-quote.html"});
var q=(location.search.match(/[?&]door=(add|new|wash|free)\b/)||[])[1];if(q)st.job=q;
render();
})();
