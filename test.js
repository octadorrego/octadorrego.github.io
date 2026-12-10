// Test: qué servicio necesito
(function(){
  var NUMERO=(window.DORREGO&&window.DORREGO.numero)||"5492262536757";
  var ORDEN=["pasta","limpieza","optimizacion","windows","office"];
  var SERV={
    pasta:{nombre:"Cambio de pasta térmica", desc:"Renueva la pasta entre el procesador y su refrigeración para bajar las temperaturas."},
    limpieza:{nombre:"Limpieza de hardware", desc:"Saca el polvo acumulado en ventiladores y componentes para mejorar la ventilación."},
    optimizacion:{nombre:"Optimización de software", desc:"Pone a punto el sistema para que encienda y responda mejor."},
    windows:{nombre:"Instalación y activación de Windows", desc:"Instala el sistema operativo y lo deja activado."},
    office:{nombre:"Instalación y activación de Office", desc:"Instala Word, Excel y PowerPoint y los deja activados."}
  };

  var boxes=document.querySelectorAll('input[name="sintoma"]');
  var err=document.getElementById("error"), res=document.getElementById("resultado"),
      lista=document.getElementById("recomendados"), irReservar=document.getElementById("ir-reservar"),
      consultar=document.getElementById("consultar");
  var reducir=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function texto(b){ return b.parentNode.querySelector("span").textContent; }

  document.getElementById("ver").addEventListener("click", function(){
    var marcados=[], porServicio={};
    boxes.forEach(function(b){
      if(!b.checked) return;
      var t=texto(b);
      marcados.push(t);
      b.getAttribute("data-servicios").split(",").forEach(function(k){
        (porServicio[k]=porServicio[k]||[]).push(t);
      });
    });
    if(!marcados.length){ err.textContent="Marcá al menos una opción."; res.hidden=true; return; }
    err.textContent="";

    var rec=ORDEN.filter(function(k){ return porServicio[k]; });
    lista.innerHTML="";
    rec.forEach(function(k){
      var d=document.createElement("div"); d.className="rec";
      var h=document.createElement("h3"); h.textContent=SERV[k].nombre;
      var p=document.createElement("p"); p.textContent=SERV[k].desc;
      //var q=document.createElement("p"); q.className="porque"; q.textContent="Lo sugerimos porque marcaste: "+porServicio[k].join("; ")+".";
      d.appendChild(h); d.appendChild(p); //d.appendChild(q);
      lista.appendChild(d);
    });

    irReservar.href="reservar.html?servicios="+rec.join(",");
    var msg="Hola! Hice el test en la página y marqué: "+marcados.join("; ")+". ¿Qué me recomendás?";
    consultar.href="https://wa.me/"+NUMERO+"?text="+encodeURIComponent(msg);

    res.hidden=false;
    res.scrollIntoView({behavior:reducir?"auto":"smooth", block:"start"});
    res.focus({preventScroll:true});
  });

  document.getElementById("rehacer").addEventListener("click", function(){
    boxes.forEach(function(b){ b.checked=false; });
    res.hidden=true; err.textContent="";
    window.scrollTo({top:0, behavior:reducir?"auto":"smooth"});
  });
})();
