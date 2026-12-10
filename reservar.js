// Página de reservas: cotización automática y envío por WhatsApp
(function(){
  var NUMERO=(window.DORREGO&&window.DORREGO.numero)||"5492262536757";
  var PASTA="Cambio de pasta térmica", LIMP="Limpieza de hardware", OPT="Optimización de software",
      WIN="Instalación y activación de Windows", OFF="Instalación y activación de Office";

  var PRECIO_SOFT=5000; // Windows u Office, cada uno
  // Combinaciones de pasta (P), limpieza (L) y optimización (O). Cualquier otra => "A confirmar"
  var PACKS={ "P":30000, "L":20000, "O":25000, "PL":40000, "PO":40000, "LO":30000, "PLO":50000 };

  var btn=document.getElementById("reservar"), err=document.getElementById("error"),
      overlay=document.getElementById("overlay"), cont=document.getElementById("continuar");

  function pesos(n){ return "$" + n.toLocaleString("es-AR"); }

  function leer(){
    var s=Array.prototype.map.call(document.querySelectorAll('input[name="servicio"]:checked'),function(i){return i.value;});
    var e=document.querySelector('input[name="equipo"]:checked');
    var m=document.querySelector('input[name="modalidad"]:checked');
    return {servicios:s, equipo:e?e.value:null, modalidad:m?m.value:null};
  }

  function cotizar(s){
    var has=function(n){return s.indexOf(n)>-1;};
    var clave=(has(PASTA)?"P":"")+(has(LIMP)?"L":"")+(has(OPT)?"O":"");
    var soft=(has(WIN)?PRECIO_SOFT:0)+(has(OFF)?PRECIO_SOFT:0);
    var hard=0, confirmar=false;
    if(clave!==""){
      if(PACKS.hasOwnProperty(clave)) hard=PACKS[clave];
      else confirmar=true;
    }
    return {hard:hard, soft:soft, confirmar:confirmar, total:confirmar?null:hard+soft};
  }

  // Servicios tildados desde el test: reservar.html?servicios=pasta,limpieza
  (function(){
    var p=new URLSearchParams(window.location.search).get("servicios");
    if(!p) return;
    var claves=p.split(","), alguno=false;
    document.querySelectorAll('input[name="servicio"]').forEach(function(i){
      if(claves.indexOf(i.getAttribute("data-key"))>-1){ i.checked=true; alguno=true; }
    });
    if(alguno) document.getElementById("aviso-test").hidden=false;
  })();

  btn.addEventListener("click", function(){
    var d=leer();
    if(!d.servicios.length){ err.textContent="Elegí al menos un servicio."; return; }
    if(!d.equipo){ err.textContent="Indicá si tu equipo es PC o notebook."; return; }
    if(!d.modalidad){ err.textContent="Indicá si el servicio es a domicilio o si entregás el equipo."; return; }
    err.textContent="";
    var c=cotizar(d.servicios);

    var dom=(d.modalidad==="A domicilio");
    var etiqueta=dom?"Monto total (sin traslado)":"Monto total";
    var precio=document.getElementById("precio"), extra=document.getElementById("extra"), cot, aviso=[];
    if(c.confirmar){
      cot="A confirmar";
      precio.innerHTML='<small>Monto total</small><strong class="tbc">A confirmar</strong>';
      aviso.push("Esta combinación de servicios se cotiza por WhatsApp.");
    } else {
      cot=pesos(c.total);
      precio.innerHTML='<small>'+etiqueta+'</small><strong>'+cot+'</strong>';
    }
    if(dom){
      aviso.push("El servicio a domicilio tiene un costo extra por el traslado, que se confirma por WhatsApp.");
      if(!c.confirmar) cot+=" + traslado (a confirmar)";
    }
    extra.textContent=aviso.join(" ");
    extra.style.display=aviso.length?"block":"none";

    var msg="Hola! Quiero reservar un servicio técnico.\n\nTipo de equipo: "+d.equipo+"\nModalidad: "+d.modalidad+"\nServicios:\n"+
      d.servicios.map(function(x){return "• "+x+((x===WIN||x===OFF)?" ("+pesos(PRECIO_SOFT)+")":"");}).join("\n")+"\n\nCotización: "+cot;
    cont.href="https://wa.me/"+NUMERO+"?text="+encodeURIComponent(msg);
    overlay.classList.add("open");
    cont.focus();
  });

  function cerrar(){ overlay.classList.remove("open"); btn.focus(); }
  document.getElementById("cancelar").addEventListener("click", cerrar);
  overlay.addEventListener("click", function(e){ if(e.target===overlay) cerrar(); });
  cont.addEventListener("click", function(){ setTimeout(function(){ overlay.classList.remove("open"); }, 300); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && overlay.classList.contains("open")) cerrar(); });
})();
