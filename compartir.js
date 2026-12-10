// Compartir la página con un amigo
(function(){
  // Dirección de la carpeta donde está publicada la página (sin index.html ni parámetros)
  var url=window.location.href.split(/[?#]/)[0].replace(/[^\/]*$/,"");
  var msg=document.getElementById("mensaje"), wa=document.getElementById("whatsapp"),
      compartir=document.getElementById("compartir"), copiar=document.getElementById("copiar"),
      estado=document.getElementById("estado");
  document.getElementById("link").textContent=url;

  function completo(){ return msg.value.trim()+"\n"+url; }
  function actualizar(){ wa.href="https://wa.me/?text="+encodeURIComponent(completo()); }
  msg.addEventListener("input", actualizar);
  actualizar();

  function aviso(t){ estado.textContent=t; }

  if(navigator.share){
    compartir.hidden=false;
    compartir.addEventListener("click", function(){
      navigator.share({title:"Dorrego Service", text:msg.value.trim(), url:url}).catch(function(){});
    });
  }

  copiar.addEventListener("click", function(){
    var t=completo();
    function respaldo(){
      var a=document.createElement("textarea"); a.value=t; a.setAttribute("readonly","");
      a.style.position="fixed"; a.style.opacity="0"; document.body.appendChild(a); a.select();
      var ok=false; try{ ok=document.execCommand("copy"); }catch(e){}
      document.body.removeChild(a);
      aviso(ok?"Copiado. Ya podés pegarlo donde quieras.":"No se pudo copiar. Seleccioná el texto y copialo a mano.");
    }
    if(navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(t).then(function(){ aviso("Copiado. Ya podés pegarlo donde quieras."); }, respaldo);
    } else { respaldo(); }
  });
})();
