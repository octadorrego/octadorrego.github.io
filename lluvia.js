// Fondo animado: lluvia lenta de tornillos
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
    var s=7+Math.random()*9;
    return {x:Math.random()*W, y:Math.random()*H, s:s, L:s*3.6, vy:16+Math.random()*22, vx:(Math.random()-.5)*6,
            a:Math.random()*6.28, va:(Math.random()-.5)*0.5, ph:Math.random()*6.28, o:0.14+Math.random()*0.16};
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
/*
  function tornillo(it){
    var s=it.s, L=it.L, hh=s*0.7, w=s*0.55, y;
    ctx.save(); ctx.translate(it.x,it.y); ctx.rotate(it.a);
    ctx.strokeStyle="rgba("+color+","+it.o+")";
    ctx.fillStyle="rgba("+color+","+(it.o*0.35)+")";
    ctx.lineWidth=1.4; ctx.lineJoin="round";
    ctx.beginPath(); ctx.moveTo(-s*0.8,-L/2-hh); ctx.lineTo(s*0.8,-L/2-hh); ctx.lineTo(s,-L/2); ctx.lineTo(-s,-L/2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w,-L/2); ctx.lineTo(w,-L/2); ctx.lineTo(w,L/2-s*0.8); ctx.lineTo(0,L/2); ctx.lineTo(-w,L/2-s*0.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    for(y=-L/2+s*0.5; y<L/2-s*0.9; y+=s*0.5){ ctx.moveTo(-w,y); ctx.lineTo(w,y+s*0.25); }
    ctx.stroke();
    ctx.restore();
  }
  */
  function tornillo(it){
    var s = it.s * 1.3; // Escala base ajustada para que tenga presencia similar al tornillo
    var pin = s * 0.35; // Largo de los pines
    var inner = s * 0.55; // Tamaño del núcleo interno
    var i, pos;

    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate(it.a);
    ctx.strokeStyle = "rgba(" + color + "," + it.o + ")";
    ctx.fillStyle = "rgba(" + color + "," + (it.o * 0.35) + ")";
    ctx.lineWidth = 1.4;
    ctx.lineJoin = "round";

    // Cuerpo principal del microchip
    ctx.beginPath();
    ctx.rect(-s, -s, s * 2, s * 2);
    ctx.fill();
    ctx.stroke();

    // Núcleo interno (silicio) y muesca de orientación
    ctx.strokeRect(-inner, -inner, inner * 2, inner * 2);
    ctx.beginPath();
    ctx.arc(-s * 0.65, -s * 0.65, s * 0.14, 0, Math.PI * 2);
    ctx.stroke();

    // Pines metálicos en los 4 lados (3 pines por lado)
    ctx.beginPath();
    for(i = -1; i <= 1; i++){
        pos = i * (s * 0.52);
        // Arriba
        ctx.moveTo(pos, -s); ctx.lineTo(pos, -s - pin);
        // Abajo
        ctx.moveTo(pos, s);  ctx.lineTo(pos, s + pin);
        // Izquierda
        ctx.moveTo(-s, pos); ctx.lineTo(-s - pin, pos);
        // Derecha
        ctx.moveTo(s, pos);  ctx.lineTo(s + pin, pos);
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
      if(it.y>H+it.L){ it.y=-it.L*1.5; it.x=Math.random()*W; }
      tornillo(it);
    }
    requestAnimationFrame(cuadro);
  }

  window.addEventListener("resize", ajustar);
  ajustar();
  requestAnimationFrame(cuadro);
})();
