/* Live front-view drawing for the sliding, telescopic and folding door planners. planner.js calls slideDraw after every change. */
(function(){
var INK="#052748",ACC="#2a7a8f",F=276,CX=210;
var FIN={"Clear anodized":"#b9c2c9","Dark bronze anodized":"#5a4433","Black anodized":"#24282c","Painted":"#5d8197","Clad":"#8f989e","Special anodize":"#b7a27a"};
var opened={};
function n(v){return(+v).toFixed(1)}
function R(x,y,w,h,f,m){return'<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+f+'" '+(m||"")+"/>"}
function T(x,y,t){return'<text x="'+n(x)+'" y="'+n(y)+'" text-anchor="middle">'+t+"</text>"}
function dim(x1,x2,y,t){return'<path d="M'+n(x1)+" "+y+"H"+n(x2)+"M"+n(x1)+" "+(y-5)+"v10M"+n(x2)+" "+(y-5)+'v10" stroke="'+INK+'" fill="none"/>'+T((x1+x2)/2,y+16,t)}
window.slideDraw=function(id,o){
var svg=document.getElementById(id);if(!svg)return;
var S=Math.min(2.1,340/o.max),W=o.W*S,H=84*S,hd=o.hd*S,x=CX-W/2,top=F-H,fin=FIN[o.fin]||"#b9c2c9",line='stroke="'+INK+'" stroke-opacity=".5"',has=function(v){return o.opts.indexOf(v)>-1},s="";
var fold=/^f/.test(o.kind),two=/^(bi|p6|f2)$/.test(o.kind),per={single:2,bi:2,p3:3,p6:3,f1:2,f2:2}[o.kind],half=two?W/2:W,pw=half/per,clear=o.oin*S/(two?2:1),isOpen=!!opened[id];
s+='<defs><linearGradient id="'+id+'G" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f7fb"/><stop offset=".42" stop-color="#b3dbe8"/><stop offset=".5" stop-color="#d3edf5"/><stop offset=".58" stop-color="#b3dbe8"/><stop offset="1" stop-color="#d9f0f7"/></linearGradient></defs>';
s+=R(-600,-400,1620,F+400,"#f3f6f9")+R(-600,F,1620,250,"#d5dee6")+'<path d="M-600 '+F+'H1020" stroke="'+INK+'" stroke-width="1.5"/>';
/* what you see through the opening */
s+=R(x,top,W,H,"#dfe7ed");
function glass(px,w,op){var a=2.6*S,b=3*S,c=9*S;return'<g fill-opacity="'+op+'">'+R(px,top,w,H,fin,line)+R(px+a,top+b,w-2*a,H-b-c,"url(#"+id+"G) #cfe8f0",line)+"</g>"}
function bars(px,w){return has("Aluminum cart bars")?R(px+1.5*S,F-36*S,w-3*S,2*S,fin,line)+R(px+1.5*S,F-14*S,w-3*S,2*S,fin,line):""}
function arrow(px,w,d){var m=px+w/2,y=top+H*.42,l=Math.min(15,w*.26);return'<path class="sl-ar" d="M'+n(m-d*l)+" "+n(y)+"H"+n(m+d*l)+"m"+(-d*5)+" -5l"+(d*5)+" 5l"+(-d*5)+' 5" stroke="'+INK+'" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}
function brk(px,w,d){return o.style!=="FBO"?"":'<path d="M'+n(d>0?px+3:px+w-3)+" "+n(top+4)+"L"+n(d>0?px+w-3:px+3)+" "+n(top+H/2)+"L"+n(d>0?px+3:px+w-3)+" "+n(F-4)+'" stroke="'+ACC+'" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>'}
/* one side of the door: d is the way it moves, 1 to the right */
function side(x0,d){var g="",i,px;
if(fold){var jx=d>0?x0+half:x0;
g+='<g class="sl-p" data-t="translate('+n(jx)+'px,0) scaleX('+((half-clear)/half).toFixed(3)+') translate('+n(-jx)+'px,0)">'+glass(x0,pw,1)+glass(x0+pw,pw,1);
[.12,.5,.85].forEach(function(f){g+=R(x0+pw-1.5,top+H*f-5,3,10,INK)});
return g+arrow(x0,pw,d)+arrow(x0+pw,pw,d)+"</g>"}
for(i=0;i<per-1;i++){px=d>0?x0+i*pw:x0+half-(i+1)*pw;var lead=i===0;
g+='<g class="sl-p" data-t="translate('+n(d*clear*(per-1-i)/(per-1))+'px,0)">'+glass(px,pw,1)+brk(px,pw,d)+bars(px,pw)+(lead&&has("Electric lock")?R(d>0?px+.5:px+pw-6,F-44*S,5.5,9*S,ACC,line):"")+arrow(px,pw,d)+"</g>"}
px=d>0?x0+half-pw:x0;g+=glass(px,pw,.93)+brk(px,pw,d)+bars(px,pw);
if(has("Sidelite protection"))g+='<path d="M'+n(px+3)+" "+(F+3)+"V"+n(F-30*S)+"H"+n(px+pw-3)+"V"+(F+3)+"M"+n(px+3)+" "+n(F-15*S)+"H"+n(px+pw-3)+'" stroke="'+INK+'" stroke-width="2.6" fill="none"/>';
return g}
s+=two?side(x,-1)+side(x+W/2,1):side(x,o.dir==="left"?-1:1);
if(has("Extra detector holding beams"))[24,48].forEach(function(h){[x+3,x+W-3].forEach(function(q){s+='<circle cx="'+n(q)+'" cy="'+n(F-h*S)+'" r="3" fill="#c0392b" stroke="#fff"/>'})});
/* frame, transom and header */
var tr=o.trans?18*S:0,sur=/^Surface/.test(o.mount),ho=sur?4*S:0;
s+='<path d="M'+n(x-2.5)+" "+F+"V"+n(top-hd-tr)+"H"+n(x+W+2.5)+"V"+F+'" stroke="'+fin+'" stroke-width="5" fill="none"/>';
if(tr){s+=R(x,top-hd-tr,W,tr,fin,line)+R(x+3*S,top-hd-tr+2.5*S,W-6*S,tr-4*S,"url(#"+id+"G) #cfe8f0",line)}
s+=R(x-2.5-ho,top-hd-(sur?1.5*S:0),W+5+2*ho,hd+(sur?1.5*S:0),fin,'stroke="'+INK+'" stroke-width="'+(sur?1.8:1.1)+'"');
if(!has("Conceal sensor"))s+=R(CX-13,top-hd/2-4,26,8,"#24282c",'rx="4" stroke="#8b98a3" stroke-width=".8"');
if(o.thr==="Surface-applied")s+=R(x-2.5,F-2.5,W+5,3,"#5f6b75");if(o.thr==="Recessed")s+=R(x-2.5,F+1,W+5,3,"#5f6b75");
/* sizes */
var ow=o.oin*S,ox=two?CX-ow/2:o.dir==="left"?x+W-ow:x;
s+=dim(ox,ox+ow,F+14,"Opening "+o.open)+dim(x,x+W,F+44,"Frame "+o.frame);
svg.innerHTML=s;var hi=(84+o.hd+18)*S+16;svg.setAttribute("viewBox","10 "+n(F-hi)+" 400 "+n(hi+68));
svg.setAttribute("aria-label","Drawing: "+o.name+", frame "+o.frame+", "+o.fin.toLowerCase());
var cap=document.getElementById(id+"C");cap.textContent="Seen from outside. "+(fold?"Arrows show how the door folds.":"Arrows show how the door slides."+(o.style==="FBO"?" Dashed lines: panels that swing out in an emergency.":""))+(!two&&o.dir==="Not sure"?" Direction to be confirmed.":"")+" For planning only.";
put(svg,isOpen);
var b=document.getElementById(id+"B");if(!b.dataset.ok){b.dataset.ok=1;b.addEventListener("click",function(){opened[id]=!opened[id];put(svg,opened[id])})}
function put(v,on){[].forEach.call(v.querySelectorAll(".sl-p"),function(g){g.style.transform=on?g.dataset.t:""});v.classList.toggle("is-open",on);var q=document.getElementById(id+"B");q.textContent=on?"Close the door":"See it open";q.setAttribute("aria-pressed",on?"true":"false")}
}})();
