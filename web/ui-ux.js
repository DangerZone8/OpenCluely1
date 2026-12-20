/* Subtle pointer-driven depth for the Slickly product hero. */
(function(){
  var art=document.querySelector(".hero-art"),win=art&&art.querySelector(".desktop-window");
  if(!art||!win||!window.matchMedia("(hover:hover) and (pointer:fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var frame=0,last=null;
  art.addEventListener("pointermove",function(e){
    var r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    last={x:x,y:y};
    if(frame)return;
    frame=requestAnimationFrame(function(){frame=0;if(!last)return;win.style.transform="rotateY("+(-8+last.x*10)+"deg) rotateX("+(4-last.y*7)+"deg) translateZ(38px)";});
  });
  art.addEventListener("pointerleave",function(){last=null;win.style.transform="";});
})();
