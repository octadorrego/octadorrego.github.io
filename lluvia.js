/ Fondo animado: lluvia lenta de chips
(function(){
  var cv=document.getElementById("lluvia");
  if(!cv||!cv.getContext) return;
  var reducir=(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)?0.4:1;
  var ctx=cv.getContext("2d"), W=0, H=0, dpr=1, items=[], color="31,111,235";

  function leerColor(){
    var v=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    var m=/^#([0-9a-f]{6})$/i.exec(v);
    if(m){ var n=parseInt(m[1],16); color=((n>>16)&255)+","+((n>>8)&255)+","+(n&255); }
  }
  try{ window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", leerColor); }catch(e){}

  function nuevo(){
    var s=5.5+Math.random()*6.5;
    var pin=s*0.35;
    return {
      x:Math.random()*W,
      y:Math.random()*H,
      s:s,
      pin:pin,
      margen:(s+pin)*1.6,
      vy:15+Math.random()*20,
      vx:(Math.random()-.5)*6,
      a:Math.random()*6.28,
      va:(Math.random()-.5)*0.45,
      ph:Math.random()*6.28,
      o:0.14+Math.random()*0.16
    };
  }

  function ajustar(){
    dpr=Math.min(window.devicePixelRatio||1,2);
    W=window.innerWidth; H=window.innerHeight;
    cv.width=W*dpr; cv.height=H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.max(18,Math.min(50,Math.round(W/30)));
    while(items.length<n) items.push(nuevo());
    items.length=n;
    leerColor();
  }

  function tornillo(it){
    var s=it.s, pin=it.pin, inner=s*0.55, i, pos;
    ctx.save();
    ctx.translate(it.x,it.y);
    ctx.rotate(it.a);
    ctx.strokeStyle="rgba("+color+","+it.o+")";
    ctx.fillStyle="rgba("+color+","+(it.o*0.35)+")";
    ctx.lineWidth=1.4;
    ctx.lineJoin="round";

    // Encapsulado principal del chip
    ctx.beginPath();
    ctx.rect(-s,-s,s*2,s*2);
    ctx.fill();
    ctx.stroke();

    // Núcleo interno y marca de orientación (pin 1)
    ctx.strokeRect(-inner,-inner,inner*2,inner*2);
    ctx.beginPath();
    ctx.arc(-s*0.62,-s*0.62,s*0.14,0,Math.PI*2);
    ctx.stroke();

    // Pines en los 4 lados (3 por lado)
    ctx.beginPath();
    for(i=-1; i<=1; i++){
      pos=i*(s*0.52);
      ctx.moveTo(pos,-s); ctx.lineTo(pos,-s-pin);
      ctx.moveTo(pos,s);  ctx.lineTo(pos,s+pin);
      ctx.moveTo(-s,pos); ctx.lineTo(-s-pin,pos);
      ctx.moveTo(s,pos);  ctx.lineTo(s+pin,pos);
    }
    ctx.stroke();

    ctx.restore();
  }

  var last=0;
  function cuadro(t){
    var dt=Math.min((t-last)/1000,0.1)*reducir; last=t;
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<items.length;i++){
      var it=items[i];
      it.y+=it.vy*dt;
      it.x+=(it.vx+Math.sin(t/2200+it.ph)*5)*dt;
      it.a+=it.va*dt;
      if(it.y>H+it.margen){ it.y=-it.margen*1.4; it.x=Math.random()*W; }
      chip(it);
    }
    requestAnimationFrame(cuadro);
  }

  window.addEventListener("resize", ajustar);
  ajustar();
  requestAnimationFrame(cuadro);
})();
