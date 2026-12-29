/* Тема сайта: по умолчанию как на компьютере, кнопка ◐ переключает вручную */
(function(){
"use strict";
var KEY="slidemind-theme",html=document.documentElement,mq=window.matchMedia("(prefers-color-scheme: dark)");
function saved(){try{return localStorage.getItem(KEY)}catch(e){return null}}
var chosen=saved();
function apply(){
  var t=chosen||(mq.matches?"dark":"light"),dark=t==="dark";
  html.setAttribute("data-theme",t);
  [].forEach.call(document.querySelectorAll("picture source"),function(src){src.media=dark?"all":"not all"});
  var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=dark?"#19191b":"#fbf6ee";
  var b=document.getElementById("themeBtn");
  if(b){var n={ru:"Тема: светлая или тёмная",ro:"Temă: deschisă sau întunecată",en:"Theme: light or dark"};
    var label=n[html.lang]||n.ru;b.title=label;b.setAttribute("aria-label",label);b.setAttribute("aria-pressed",dark?"true":"false")}
}
apply();
if(mq.addEventListener)mq.addEventListener("change",apply);
document.addEventListener("DOMContentLoaded",function(){
  apply();
  new MutationObserver(apply).observe(html,{attributes:true,attributeFilter:["lang"]});
  document.getElementById("themeBtn").addEventListener("click",function(){
    var next=html.getAttribute("data-theme")==="dark"?"light":"dark";
    /* выбрали то же, что на компьютере — снова следим за компьютером */
    chosen=next===(mq.matches?"dark":"light")?null:next;
    try{if(chosen)localStorage.setItem(KEY,chosen);else localStorage.removeItem(KEY)}catch(e){}
    apply();
  });
});
})();
