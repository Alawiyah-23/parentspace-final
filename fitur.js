(function(){
var K="ps-theme",d=document,r=d.documentElement;
var css=':root[data-theme="dark"]{--bg:#1b1a20;--card:#25242c;--ink:#f3eee6;--mute:#a6a2b0;--line:#38363f;--c1:#232b3d;--c2:#1f3330;--c3:#3a2e22;--c4:#3b2530;--c5:#2d2840}'
+'#ps-bar{position:fixed;top:0;left:0;height:4px;width:0;background:var(--brand);z-index:100;transition:width .1s}'
+'#ps-theme{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:100;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:10px 16px;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.18)}';
var s=d.createElement("style");s.textContent=css;d.head.appendChild(s);
function sys(){return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}
function cur(){return r.getAttribute("data-theme")||sys()}
var saved=null;try{saved=localStorage.getItem(K)}catch(e){}
if(saved)r.setAttribute("data-theme",saved);
var b=d.createElement("button");b.id="ps-theme";b.type="button";
function lab(){b.textContent=cur()==="dark"?"\u2600 Mode terang":"\u263E Mode gelap"}
b.onclick=function(){var n=cur()==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem(K,n)}catch(e){}lab()};
var bar=d.createElement("div");bar.id="ps-bar";
function upd(){var h=r.scrollHeight-innerHeight;bar.style.width=(h>0?Math.min(100,scrollY/h*100):0)+"%"}
function backFix(){var h=null;try{h=sessionStorage.getItem("ps-back")}catch(e){}
if(!h||!/^#(penulis-\d+|tentang)$/.test(h))return;
d.querySelectorAll('a[href="index.html"]').forEach(function(a){a.setAttribute("href","index.html"+h)})}
function init(){d.body.appendChild(bar);d.body.appendChild(b);lab();upd();backFix()}
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);
if(d.body)init();else d.addEventListener("DOMContentLoaded",init);

})();
