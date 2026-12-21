(function(){
var hb=document.getElementById("hb"),nv=document.getElementById("nav");
if(hb)hb.addEventListener("click",function(){var o=nv.classList.toggle("open");hb.setAttribute("aria-expanded",o)});
var dd=document.getElementById("ddProducts");
if(dd){var b=dd.querySelector(".dd-tog");
function set(o){dd.classList.toggle("open",o);if(o)dd.classList.remove("shut");else if(dd.matches(":hover"))dd.classList.add("shut");b.setAttribute("aria-expanded",o?"true":"false")}
dd.addEventListener("mouseleave",function(){dd.classList.remove("shut")});
b.addEventListener("click",function(e){e.stopPropagation();set(!dd.classList.contains("open"))});
document.addEventListener("click",function(e){if(!dd.contains(e.target))set(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&dd.classList.contains("open")){set(false);b.focus()}})}
var lb=document.getElementById("lb");
if(lb){var lbi=lb.querySelector("img");
document.querySelectorAll(".type img").forEach(function(i){i.tabIndex=0;i.addEventListener("click",function(){lbi.src=i.src;lbi.alt=i.alt;lb.classList.add("on")});i.addEventListener("keydown",function(e){if(e.key==="Enter")i.click()})});
lb.addEventListener("click",function(){lb.classList.remove("on")});
addEventListener("keydown",function(e){if(e.key==="Escape")lb.classList.remove("on")})}
})();
