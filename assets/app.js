var defaultServices=[
 {id:1,cat:"Celulares",name:"Cambio de pantalla",time:"Mismo día",price:""},
 {id:2,cat:"Celulares",name:"Cambio de batería",time:"1 a 2 horas",price:""},
 {id:3,cat:"Celulares",name:"Centro de carga / pin",time:"Mismo día",price:""},
 {id:4,cat:"Celulares",name:"Bocina o micrófono",time:"Mismo día",price:""},
 {id:5,cat:"Celulares",name:"Formateo y software",time:"1 a 3 horas",price:""},
 {id:6,cat:"Celulares",name:"Quitar cuenta / desbloqueo",time:"Según modelo",price:""},
 {id:7,cat:"Celulares",name:"Limpieza y mantenimiento",time:"1 hora",price:""},
 {id:8,cat:"Celulares",name:"Diagnóstico",time:"30 a 60 min",price:""},
 {id:9,cat:"Computadoras",name:"Formateo completo + Windows 10/11",time:"Mismo día · Office 2021 + drivers + antivirus",price:"200"},
 {id:10,cat:"Computadoras",name:"Optimización sin formateo",time:"PC lenta · virus, inicio y basura (recomendado)",price:"150"},
 {id:11,cat:"Computadoras",name:"Mantenimiento + pasta térmica",time:"Se calienta y se apaga sola · limpieza de ventilador",price:"275"},
 {id:12,cat:"Computadoras",name:"Reparación de arranque + rescate de información",time:"Pantalla azul / no entra a Windows · según falla",price:"150–250"},
 {id:13,cat:"Computadoras",name:"Instalación de drivers y configuración",time:"Sin WiFi, sin sonido o sin imagen HDMI",price:"170"},
 {id:14,cat:"Computadoras",name:"Instalar un programa",time:"Office, AutoCAD, Photoshop, impresora… · por programa",price:"200–300"},
 {id:15,cat:"Computadoras",name:"Revisión + optimización + cotización SSD",time:"Disco lento o con ruido · mano de obra SSD $250 + costo SSD",price:"300"},
 {id:16,cat:"Computadoras",name:"Respaldo de fotos/documentos (antes de formatear)",time:"Extra al formateo",price:"50"},
 {id:19,cat:"Computadoras",name:"Paquete Estudiante",time:"Formateo Full + Office + programas de tareas + antivirus",price:"500"},
 {id:20,cat:"Computadoras",name:"Paquete Negocio",time:"Formateo + Office + facturación + impresora + respaldo",price:"650"},
 {id:21,cat:"Computadoras",name:"Cambio de teclado o pantalla",time:"Según pieza",price:""},
 {id:22,cat:"Computadoras",name:"Diagnóstico general",time:"30 a 60 min",price:""},
 {id:17,cat:"Extras",name:"Salida a domicilio — Reforma 2da / Santa María",time:"Zona local",price:"Sin costo"},
 {id:23,cat:"Extras",name:"Salida a domicilio — domicilios allegados",time:"Cerca de la zona",price:"+30"},
 {id:24,cat:"Extras",name:"Salida a domicilio — rancherías / Jalupa / Soyataco",time:"Zona extendida",price:"+60"},
 {id:18,cat:"Extras",name:"Servicio urgente",time:"Prioritario",price:""}
];

var STORAGE_KEY="taller-precios-entregas-v1";
var services=[]; var deliveries=[]; var nextId=100; var activeCat="all"; var activeStatus="all";
function saveData(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify({services:services,deliveries:deliveries,nextId:nextId})); }catch(e){} }
function loadData(){
  try{
    var raw=localStorage.getItem(STORAGE_KEY);
    if(raw){ var data=JSON.parse(raw); if(data && Array.isArray(data.services) && Array.isArray(data.deliveries)){ services=data.services; deliveries=data.deliveries; nextId=Number(data.nextId)||100; mergeWexFix(); return; } }
  }catch(e){}
  services=defaultServices.slice(); deliveries=[]; nextId=100;
}
// WEX FIX 2026: agrega los servicios nuevos a listas ya guardadas
// y rellena el precio solo en los que seguían vacíos (no pisa precios ya editados).
// v1.8: el relleno ya no es solo Computadoras/Extras: si un servicio guardado
// tiene el precio vacío y el default trae uno (fijo, rango o texto), se rellena.
function mergeWexFix(){
  var legacy={"Formateo + Windows":"Formateo completo + Windows 10/11","Quitar virus y optimizar":"Optimización sin formateo","Limpieza + pasta térmica":"Mantenimiento + pasta térmica","Respaldo de información":"Respaldo de fotos/documentos (antes de formatear)","Instalación de programas / Office":"Instalar un programa","Cambio a SSD / más RAM":"Revisión + optimización + cotización SSD","Revisión a domicilio":"Salida a domicilio — Reforma 2da / Santa María"};
  var changed=false;
  // Renombra servicios de la lista anterior a su nombre WEX FIX
  services.forEach(function(s){ if(legacy[s.name]){ s.name=legacy[s.name]; changed=true; } });
  defaultServices.forEach(function(def){
    var found=null;
    services.forEach(function(s){ if(s.name===def.name) found=s; });
    if(!found){ services.push({id:++nextId,cat:def.cat,name:def.name,time:def.time,price:def.price}); changed=true; }
    else if((found.price===""||found.price==null)&&def.price!==""){ found.price=def.price; found.time=def.time; changed=true; }
  });
  if(changed) saveData();
}
loadData();
function $(id){return document.getElementById(id)}
function money(n){ if(n===""||n==null) return "—"; if(!isNaN(Number(n))) return "$"+Number(n).toLocaleString("es-MX"); return String(n); }
function toast(msg){ var t=$("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(function(){t.classList.remove("show")},2600); }
/* v1.8: imprimir solo una cosa (etiqueta o papel de garantía). El CSS de
   impresión muestra únicamente la sección pedida; al terminar se limpia. */
function printOnly(kind){
  document.body.classList.remove("print-label","print-paper");
  document.body.classList.add("print-"+kind);
  window.print();
}
window.addEventListener("afterprint",function(){ document.body.classList.remove("print-label","print-paper"); });
function esc(s){ return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }

function renderPrices(){
  var q=($("search").value||"").toLowerCase().trim();
  var cats=["Celulares","Computadoras","Extras"];
  var html="";
  cats.forEach(function(cat){
    if(activeCat!=="all"&&activeCat!==cat) return;
    var items=services.filter(function(s){return s.cat===cat && (!q || s.name.toLowerCase().indexOf(q)>-1)});
    if(!items.length) return;
    html+='<article class="card cat"><div class="cat-head"><h3>'+(cat==="Celulares"?"📱 Celulares":cat==="Computadoras"?"💻 Computadoras":"🧰 Extras")+'</h3><span>'+items.length+' servicios</span></div>';
    items.forEach(function(s){
      /* v1.8: el precio es type="text" (no "number"): los defaults incluyen
         rangos ("150–250") y textos ("Sin costo", "+30") que un input number
         BORRA al cargar — por eso se veían casillas vacías aunque el precio
         sí estaba en la lista. Placeholder "Según pieza" cuando no hay fijo. */
      html+='<div class="row"><div class="row-info"><strong>'+esc(s.name)+'</strong><small>'+esc(s.time)+'</small></div><div class="price-wrap"><span>$</span><input type="text" inputmode="decimal" placeholder="'+(s.price===""||s.price==null?"Según pieza":"Precio")+'" value="'+esc(s.price)+'" data-price-id="'+s.id+'" aria-label="Precio de '+esc(s.name)+'"></div><button class="del-btn" data-del-service="'+s.id+'" aria-label="Quitar '+esc(s.name)+'">×</button></div>';
    });
    html+='</article>';
  });
  if(!html) html='<div class="card empty"><strong>Nada por aquí</strong>No hay servicios con ese nombre. Prueba con otra palabra o agrégalo abajo.</div>';
  $("priceGrid").innerHTML=html;
  document.querySelectorAll("[data-price-id]").forEach(function(inp){
    inp.addEventListener("input",function(){ var s=services.find(function(x){return x.id==inp.getAttribute("data-price-id")}); if(s) s.price=inp.value; saveData(); syncServiceSelect(); updateStats(); });
  });
  document.querySelectorAll("[data-del-service]").forEach(function(b){
    b.addEventListener("click",function(){ services=services.filter(function(x){return x.id!=b.getAttribute("data-del-service")}); saveData(); renderPrices(); syncServiceSelect(); updateStats(); toast("Servicio quitado de la lista"); });
  });
  updateStats();
}
function syncServiceSelect(){
  var sel=$("dService"); var cur=sel.value;
  sel.innerHTML='<option value="">Servicio…</option>'+services.map(function(s){return '<option value="'+esc(s.name)+'" data-p="'+esc(s.price)+'">'+esc(s.name)+(s.price?' — '+money(s.price):'')+'</option>'}).join("");
  if(cur) sel.value=cur;
}
function updateStats(){
  $("statServices").textContent=services.length;
  $("statPending").textContent=deliveries.filter(function(d){return d.status!=="Entregado"}).length;
  $("statReady").textContent=deliveries.filter(function(d){return d.status==="Listo"}).length;
  renderDeliverySummary();
  renderInicioDash();
}
/* v1.7 — "Hoy en el taller" (Inicio): lo urgente primero. Es el corazón de la
   app como compañera diaria: vencidas, para hoy, listas para recoger y por cobrar. */
function renderInicioDash(){
  var o=$("dashOverdue"); if(!o) return;
  var b=deliveryBuckets();
  var ready=deliveries.filter(function(d){return d.status==="Listo"}).length;
  var pending=deliveries.filter(function(d){return d.status!=="Entregado"}).length;
  o.textContent=b.overdue.length;
  $("dashToday").textContent=b.today.length;
  $("dashReady").textContent=ready;
  $("dashDue").textContent=money(totalPorCobrar());
  $("dashNote").textContent=pending===0
    ? "Sin equipos en el taller. Cuando entre un cliente, regístralo abajo y aparece aquí."
    : "Tienes "+pending+(pending===1?" equipo":" equipos")+" en el taller · "+ready+(ready===1?" listo":" listos")+" para recoger.";
  var items=deliveries.filter(function(d){
    if(d.status==="Entregado") return false;
    if(d.status==="Listo") return true;
    var diff=dayDiff(d.date); return diff!==null&&diff<=0;
  }).slice().sort(function(a,b){
    function rank(d){ var diff=dayDiff(d.date); if(diff!==null&&diff<0) return 0; if(diff===0) return 1; return 2; }
    var ra=rank(a), rb=rank(b); if(ra!==rb) return ra-rb;
    return String(a.date||"9999").localeCompare(String(b.date||"9999"));
  }).slice(0,5);
  if(!items.length){ $("dashList").innerHTML='<div class="dash-empty">Nada pendiente para hoy. 🎉</div>'; return; }
  $("dashList").innerHTML=items.map(function(d){
    var diff=dayDiff(d.date);
    var pill=d.status==="Listo"?'<span class="pill pill-listo">Listo</span>':(diff!==null&&diff<0?'<span class="pill pill-vencida">⚠ Vencida</span>':'<span class="pill pill-hoy">Hoy</span>');
    return '<div class="dash-row"><div style="min-width:0"><strong>'+esc(d.client)+' — '+esc(d.device)+'</strong><small>'+esc(dateLabel(d.date))+' · '+esc(d.status)+'</small></div>'+pill+'</div>';
  }).join("");
}
function dayDiff(iso){
  if(!iso) return null;
  var today=new Date(); today.setHours(0,0,0,0);
  var d=new Date(iso+"T12:00:00"); d.setHours(0,0,0,0);
  return Math.round((d-today)/86400000);
}
function restOf(d){ return Math.max(0,(Number(d.total)||0)-(Number(d.advance)||0)); }
function deliveryBuckets(){
  var overdue=[], todayList=[];
  deliveries.forEach(function(d){ if(d.status==="Entregado"||!d.date) return; var diff=dayDiff(d.date); if(diff<0) overdue.push(d); else if(diff===0) todayList.push(d); });
  return {overdue:overdue, today:todayList};
}
function totalPorCobrar(){ return deliveries.filter(function(d){return d.status!=="Entregado"}).reduce(function(sum,d){return sum+restOf(d)},0); }
function renderDeliverySummary(){
  var sumEl=$("deliverySummary"), alertEl=$("deliveryAlerts");
  if(!sumEl||!alertEl) return;
  var b=deliveryBuckets(); var total=totalPorCobrar();
  sumEl.innerHTML='<div class="summary-bar">'
    +'<div class="sum-card'+(b.overdue.length?' is-overdue':'')+'"><b>'+b.overdue.length+'</b><span>'+(b.overdue.length===1?'entrega vencida':'entregas vencidas')+'</span></div>'
    +'<div class="sum-card'+(b.today.length?' is-today':'')+'"><b>'+b.today.length+'</b><span>'+(b.today.length===1?'entrega para hoy':'entregas para hoy')+'</span></div>'
    +'<div class="sum-card sum-main"><b>'+money(total)+'</b><span>total por cobrar · equipos sin entregar</span></div>'
    +'</div>';
  var alerts="";
  if(b.overdue.length){
    alerts+='<div class="alert-box alert-overdue"><span aria-hidden="true">⚠️</span><div><strong>'+b.overdue.length+(b.overdue.length===1?' entrega vencida: ':' entregas vencidas: ')+'</strong>'+b.overdue.map(function(d){return esc(d.client)+' — '+esc(d.device)+' ('+esc(dateLabel(d.date))+')'}).join(' · ')+'<br><span style="color:var(--muted)">Prioriza estos equipos o avísale al cliente del retraso.</span></div></div>';
  }
  if(b.today.length){
    alerts+='<div class="alert-box alert-today"><span aria-hidden="true">📅</span><div><strong>'+b.today.length+(b.today.length===1?' entrega es hoy: ':' entregas son hoy: ')+'</strong>'+b.today.map(function(d){return esc(d.client)+' — '+esc(d.device)}).join(' · ')+'<br><span style="color:var(--muted)">Que no se te pase — déjalos listos y avisa al cliente.</span></div></div>';
  }
  alertEl.innerHTML=alerts;
}
function dateLabel(iso){
  if(!iso) return "Sin fecha";
  var diff=dayDiff(iso);
  var d=new Date(iso+"T12:00:00");
  var nice=d.toLocaleDateString("es-MX",{weekday:"short",day:"numeric",month:"short"});
  if(diff===0) return nice+" · ¡Hoy!";
  if(diff===1) return nice+" · Mañana";
  if(diff>1) return nice+" · En "+diff+" días";
  return nice+" · Venció hace "+Math.abs(diff)+"d";
}
function renderDeliveries(){
  var list=deliveries.filter(function(d){return activeStatus==="all"||d.status===activeStatus});
  // Urgentes primero: vencidas, luego hoy, luego por fecha; entregados al final
  list=list.slice().sort(function(a,b){
    function rank(d){ if(d.status==="Entregado") return 3; var diff=dayDiff(d.date); if(diff===null) return 2; if(diff<0) return 0; if(diff===0) return 1; return 2; }
    var ra=rank(a), rb=rank(b); if(ra!==rb) return ra-rb;
    return String(a.date||"9999").localeCompare(String(b.date||"9999"));
  });
  if(!deliveries.length){ $("deliveryList").innerHTML='<div class="card empty"><strong>Sin entregas registradas todavía</strong>Cuando recibas un equipo, regístralo en el formulario de arriba y aquí vas a ver cuánto falta, el resto por cobrar y si ya está listo. Todo se guarda solo en este navegador.</div>'; updateStats(); return; }
  if(!list.length){ $("deliveryList").innerHTML='<div class="card empty"><strong>Nada en este filtro</strong>No tienes equipos con ese estado ahorita.</div>'; updateStats(); return; }
  $("deliveryList").innerHTML=list.map(function(d){
    var rest=restOf(d);
    var pillClass=d.status==="Recibido"?"pill-recibido":d.status==="En reparación"?"pill-reparacion":d.status==="Listo"?"pill-listo":"pill-entregado";
    var diff=d.status==="Entregado"?null:dayDiff(d.date);
    var isOverdue=diff!==null&&diff<0; var isToday=diff===0;
    var urgencyPill=isOverdue?'<span class="pill pill-vencida">⚠ Vencida</span>':isToday?'<span class="pill pill-hoy">Hoy</span>':'';
    var ticketClass=isOverdue?' is-overdue':isToday?' is-today':'';
    var dateClass=isOverdue?'urgent':isToday?'today-label':'';
    return '<article class="ticket'+ticketClass+'"><div class="ticket-top"><div><h4>'+esc(d.client)+' — '+esc(d.device)+'</h4><p>'+esc(d.service||"Sin servicio anotado")+(d.notes?' · '+esc(d.notes):'')+(d.phone?' · '+esc(d.phone):'')+'</p></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">'+urgencyPill+'<span class="pill '+pillClass+'">'+esc(d.status)+'</span></div></div>'
    +'<div class="ticket-meta"><div><label>Entrega</label><strong class="'+dateClass+'">'+esc(dateLabel(d.date))+'</strong></div><div><label>Total</label><strong>'+money(d.total)+'</strong></div><div><label>Anticipo</label><strong>'+money(d.advance)+'</strong></div><div><label>Resta por cobrar</label><strong>'+money(rest)+'</strong></div></div>'
    +'<div class="ticket-foot"><select data-status-id="'+d.id+'" aria-label="Cambiar estado"><option '+(d.status==="Recibido"?"selected":"")+'>Recibido</option><option '+(d.status==="En reparación"?"selected":"")+'>En reparación</option><option '+(d.status==="Listo"?"selected":"")+'>Listo</option><option '+(d.status==="Entregado"?"selected":"")+'>Entregado</option></select>'
    +'<button class="btn btn-ghost" data-msg-id="'+d.id+'">Copiar aviso al cliente</button><button class="btn btn-ghost" data-goto-tab="stickers">🏷️ Sellar con garantía</button><button class="btn btn-ghost" data-del-delivery="'+d.id+'">Borrar</button></div></article>';
  }).join("");
  document.querySelectorAll("[data-status-id]").forEach(function(sel){ sel.addEventListener("change",function(){ var d=deliveries.find(function(x){return x.id==sel.getAttribute("data-status-id")}); if(d){d.status=sel.value; saveData(); renderDeliveries(); toast("Estado actualizado: "+sel.value);} }); });
  document.querySelectorAll("[data-del-delivery]").forEach(function(b){ b.addEventListener("click",function(){ deliveries=deliveries.filter(function(x){return x.id!=b.getAttribute("data-del-delivery")}); saveData(); renderDeliveries(); toast("Entrega borrada"); }); });
  document.querySelectorAll("[data-msg-id]").forEach(function(b){ b.addEventListener("click",function(){ var d=deliveries.find(function(x){return x.id==b.getAttribute("data-msg-id")}); if(!d) return; var rest=Math.max(0,(Number(d.total)||0)-(Number(d.advance)||0)); var txt="Hola "+d.client+", te aviso de tu "+d.device+": ya está "+(d.status==="Listo"?"listo para recoger ✅":"en estado: "+d.status)+"."+(rest>0?" Resta por pagar: "+money(rest)+".":" Ya quedó liquidado.")+" ¡Gracias por tu confianza!"; copyText(txt); }); });
  updateStats();
}
function copyText(txt){ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){toast("Copiado — pégalo en WhatsApp")}).catch(function(){fallbackCopy(txt)}); } else fallbackCopy(txt); }
function fallbackCopy(txt){ var ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy"); toast("Copiado");}catch(e){toast("No se pudo copiar, selecciónalo manual");} document.body.removeChild(ta); }
function pricesText(){
  var lines=["*LISTA DE PRECIOS — TALLER*","Reparación de celulares y computadoras",""];
  ["Celulares","Computadoras","Extras"].forEach(function(cat){ var items=services.filter(function(s){return s.cat===cat && s.price!==""}); if(!items.length) return; lines.push("*"+cat.toUpperCase()+"*"); items.forEach(function(s){lines.push("• "+s.name+" — "+money(s.price)+" ("+s.time+")")}); lines.push(""); });
  if(lines.length<=3) return null;
  lines.push("Precios en MXN. El diagnóstico confirma el precio final según el modelo y la pieza.");
  return lines.join("\n");
}
function wexfixText(){
  return [
"*💻 WEX FIX - PRECIOS COMPUTADORAS 2026*",
"_Servicio a Domicilio - Reforma 2da y Jalpa_",
"─────────────────────────────",
"",
"*🔥 1. PAQUETE BÁSICO - PC LENTA*",
"_La falla más común_",
"",
"🔹 Optimización Sin Formateo (Recomendado)",
"   ✓ Limpieza de virus y publicidad",
"   ✓ Acelerar inicio de Windows",
"   ✓ Borrar archivos basura y liberar memoria",
"   ✓ Ideal si tienes fotos y programas y no quieres perder nada",
"   └ *150 MXN*",
"",
"*💿 2. PAQUETE MÁS PEDIDO - FORMATEO FULL*",
"_Cuando ya no da más_",
"",
"🔹 Formateo Completo + Windows 10/11",
"   ✓ Instalación limpia de Windows",
"   ✓ Office 2021 Activado",
"   ✓ Todos los Drivers + Antivirus + PDF + Navegador",
"   ✓ Tu compu queda como nueva, rapidísima",
"   └ *200 MXN*",
"",
"   + Respaldo de fotos/documentos antes de formatear",
"   └ *+ 50 extra*",
"",
"─────────────────────────────",
"*🛠️ 3. SERVICIOS COMUNES - FALLAS REALES*",
"",
"🔹 \"Mi compu se calienta y se apaga sola\"",
"   Mantenimiento + Pasta Térmica + Limpieza de ventilador",
"   └ *275 MXN*",
"",
"🔹 \"Se queda en reparando / pantalla azul / no entra a Windows\"",
"   Reparación de arranque + rescate de información",
"   └ *$150 - 250 MXN*",
"",
"🔹 \"No da WiFi / No suena / No da imagen por HDMI\"",
"   Instalación de drivers y configuración",
"   └ *170 MXN*",
"",
"🔹 \"Quiero que me instales un programa\"",
"   Office, AutoCAD, Photoshop, impresora, etc.",
"   └ *200 - 300 MXN por programa*",
"",
"🔹 \"Mi laptop está muy lenta y su disco hace ruido\"",
"   Revisión + Optimización + Cotización de cambio a SSD",
"   └ *300 MXN* (Mano de obra cambio SSD $250 + costo SSD)",
"",
"─────────────────────────────",
"*📦 PAQUETES PROMO PARA VENDER MÁS RÁPIDO*",
"",
"*PAQUETE ESTUDIANTE - $500*",
"Formateo Full + Office + Programas para tareas + Antivirus",
"_Para secundaria / prepa / universidad_",
"",
"*PAQUETE NEGOCIO - $650*",
"Formateo + Office + Facturación + Impresora + Respaldo",
"_Para ciber / papelería / negocio_",
"─────────────────────────────",
"*🚚 COSTO DE SALIDA*",
"",
"📍 Reforma 2da, Santa María-> *SIN COSTO*",
"📍 Domicilios allegados-> *+ 30 MXN*",
"📍 Rancherías / Jalupa / Soyataco -> *+ 60 MXN*",
"",
"\"El Paquete Full en Reforma es $550, hasta Jalpa centro te sale en $650 ya con mi visita a domicilio\"",
"",
"*✅ Garantía de 15 días en software*"
  ].join("\n");
}


var INV_KEY="taller-inventario-srjtek-v1";
var invState={}; var invBrand="all";
try{ var invRaw=localStorage.getItem(INV_KEY); if(invRaw){ var parsedInv=JSON.parse(invRaw); if(parsedInv&&typeof parsedInv==="object") invState=parsedInv; } }catch(e){}
function saveInv(){ try{ localStorage.setItem(INV_KEY, JSON.stringify(invState)); }catch(e){} }
function invBrandOf(name){
  var low=String(name||"").toLowerCase();
  if(low.indexOf("iphone")>-1) return "iPhone";
  if(low.indexOf("samsung")>-1) return "Samsung";
  if(low.indexOf("moto")>-1||low.indexOf("motorola")>-1) return "Motorola";
  if(low.indexOf("xiaomi")>-1||low.indexOf("redmi")>-1||low.indexOf("poco")>-1) return "Xiaomi";
  if(low.indexOf("honor")>-1) return "Honor";
  if(low.indexOf("oppo")>-1) return "Oppo";
  return "Otras";
}
function invVentaOf(item){ var st=invState[item[0]]; if(st&&st.venta!==""&&st.venta!=null&&!isNaN(Number(st.venta))) return Number(st.venta); return Math.round(item[2]*1.45*100)/100; }
function invStockOf(item){ var st=invState[item[0]]; return st&&st.stock?Number(st.stock)||0:0; }
function money2(n){ return "$"+Number(n||0).toLocaleString("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2}); }
function renderInvStats(){
  var units=0, value=0;
  INV.forEach(function(it){ var s=invStockOf(it); units+=s; value+=s*invVentaOf(it); });
  var el=$("invStockValue"); if(el) el.textContent=money2(value);
  var lab=$("invStockLabel"); if(lab) lab.textContent="valor de tu stock a precio de venta · "+units+(units===1?" pieza":" piezas");
  var top=$("statStock"); if(top) top.textContent=units;
}
function renderInv(){
  var q=($("invSearch").value||"").toLowerCase().trim();
  var sf=$("invStockFilter").value;
  var items=INV.filter(function(it){
    if(invBrand!=="all"&&invBrandOf(it[1])!==invBrand) return false;
    if(q&&it[1].toLowerCase().indexOf(q)===-1) return false;
    var s=invStockOf(it);
    if(sf==="with"&&s<=0) return false;
    if(sf==="without"&&s>0) return false;
    return true;
  });
  $("invCount").innerHTML="Mostrando <b>"+items.length+"</b> de 318 publicaciones"+(invBrand!=="all"?" · "+esc(invBrand):"")+(q?' · “'+esc(q)+'”':"");
  if(!items.length){ $("invList").innerHTML='<div class="empty"><strong>Sin resultados</strong>Ninguna pieza coincide con ese filtro. Prueba con otro modelo o marca.</div>'; renderInvStats(); return; }
  $("invList").innerHTML=items.map(function(it){
    var venta=invVentaOf(it); var gain=venta-it[2]; var stock=invStockOf(it);
    return '<div class="inv-row"><div class="inv-name"><strong>'+esc(it[1])+'</strong><small>No. '+it[0]+' · '+esc(invBrandOf(it[1]))+' · Costo ML '+money2(it[2])+' · Ganancia <span class="inv-gain">'+money2(gain)+'</span></small>'+(it[3]?'<a href="'+esc(it[3])+'" target="_blank" rel="noopener">Ver en Mercado Libre ↗</a>':'')+'</div>'
    +'<div class="inv-field"><label>Venta (+45%) $</label><div class="price-wrap"><span>$</span><input type="number" min="0" step="0.01" value="'+venta.toFixed(2)+'" data-inv-venta="'+it[0]+'" aria-label="Precio de venta de '+esc(it[1])+'"></div></div>'
    +'<div class="inv-field"><label>Stock</label><div class="inv-stock"><input type="number" min="0" step="1" value="'+(stock||"")+'" placeholder="0" data-inv-stock="'+it[0]+'" aria-label="Stock de '+esc(it[1])+'"></div></div></div>';
  }).join("");
  renderInvStats();
}
$("invList").addEventListener("input",function(ev){
  var t=ev.target; if(!t.getAttribute) return;
  var vn=t.getAttribute("data-inv-venta"), sn=t.getAttribute("data-inv-stock");
  if(vn){ if(!invState[vn]) invState[vn]={}; invState[vn].venta=t.value; saveInv(); renderInvStats(); }
  if(sn){ if(!invState[sn]) invState[sn]={}; invState[sn].stock=t.value; saveInv(); renderInvStats(); }
});
$("invSearch").addEventListener("input",renderInv);
$("invStockFilter").addEventListener("change",renderInv);
document.querySelectorAll("#invChips .chip").forEach(function(c){ c.addEventListener("click",function(){ document.querySelectorAll("#invChips .chip").forEach(function(x){x.classList.remove("active")}); c.classList.add("active"); invBrand=c.getAttribute("data-brand"); renderInv(); }); });
$("invCopyBtn").addEventListener("click",function(){
  var withStock=INV.filter(function(it){return invStockOf(it)>0});
  if(!withStock.length){ toast("Primero anota stock en al menos una pieza"); return; }
  var lines=["*INVENTARIO — PANTALLAS EN STOCK*","WEX FIX · Precios de venta (pieza)",""];
  withStock.forEach(function(it){ lines.push("• "+it[1]+" — "+money2(invVentaOf(it))+" ("+invStockOf(it)+" en stock)"); });
  copyText(lines.join("\n"));
});
$("invCsvBtn").addEventListener("click",function(){
  function csvCell(s){ return '"'+String(s).replace(/"/g,'""')+'"'; }
  var rows=[["No.","Producto","Marca","Costo ML (MXN)","Venta +45% (MXN)","Ganancia (MXN)","Stock"].join(",")];
  INV.forEach(function(it){ var v=invVentaOf(it); rows.push([it[0],csvCell(it[1]),invBrandOf(it[1]),it[2].toFixed(2),v.toFixed(2),(v-it[2]).toFixed(2),invStockOf(it)].join(",")); });
  var blob=new Blob(["\ufeff"+rows.join("\n")],{type:"text/csv;charset=utf-8"});
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="inventario-srjtek.csv"; a.click(); setTimeout(function(){URL.revokeObjectURL(a.href)},1000); toast("Inventario descargado en CSV");
});


// Tabs
document.querySelectorAll(".tab").forEach(function(t){ t.addEventListener("click",function(){ document.querySelectorAll(".tab").forEach(function(x){x.classList.remove("active")}); t.classList.add("active"); document.querySelectorAll(".panel").forEach(function(p){p.classList.remove("active")}); $("panel-"+t.getAttribute("data-tab")).classList.add("active"); }); });
// Atajos que saltan a una pestaña (v1.7: delegado en document, así también
// funcionan los botones que se crean después, como "Sellar con garantía" en
// cada entrega o los de Diagnóstico → Precios).
document.addEventListener("click",function(ev){ var b=ev.target&&ev.target.closest?ev.target.closest("[data-goto-tab]"):null; if(!b) return; var tab=document.querySelector('.tab[data-tab="'+b.getAttribute("data-goto-tab")+'"]'); if(tab){ tab.click(); window.scrollTo({top:0,behavior:"smooth"}); } });
// Acción rápida "Nueva entrada": abre Inicio, baja al formulario y enfoca Cliente.
$("qaNewEntry").addEventListener("click",function(){ var t=document.querySelector('.tab[data-tab="inicio"]'); if(t) t.click(); var f=$("entradaForm"); if(f) f.scrollIntoView({behavior:"smooth",block:"start"}); var c=$("eClient"); if(c) setTimeout(function(){c.focus({preventScroll:true});},450); });
// Filters
$("search").addEventListener("input",renderPrices);
document.querySelectorAll("#chips .chip").forEach(function(c){ c.addEventListener("click",function(){ document.querySelectorAll("#chips .chip").forEach(function(x){x.classList.remove("active")}); c.classList.add("active"); activeCat=c.getAttribute("data-cat"); renderPrices(); }); });
document.querySelectorAll("#statusChips .chip").forEach(function(c){ c.addEventListener("click",function(){ document.querySelectorAll("#statusChips .chip").forEach(function(x){x.classList.remove("active")}); c.classList.add("active"); activeStatus=c.getAttribute("data-status"); renderDeliveries(); }); });
// Add service
$("addServiceBtn").addEventListener("click",function(){ var name=$("newName").value.trim(); if(!name){toast("Escribe el nombre del servicio"); return;} services.push({id:++nextId,cat:$("newCat").value,name:name,time:$("newTime").value.trim()||"A convenir",price:$("newPrice").value}); saveData(); $("newName").value=""; $("newPrice").value=""; $("newTime").value=""; renderPrices(); syncServiceSelect(); toast("Servicio agregado y guardado"); });
// Copy / download
$("copyPricesBtn").addEventListener("click",function(){ var t=pricesText(); if(!t){toast("Primero ponle precio a al menos un servicio"); return;} copyText(t); });
$("copyWexBtn").addEventListener("click",function(){ copyText(wexfixText()); });
$("downloadBtn").addEventListener("click",function(){ var t=pricesText(); if(!t){toast("Primero ponle precio a al menos un servicio"); return;} var blob=new Blob([t],{type:"text/plain;charset=utf-8"}); var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="lista-de-precios.txt"; a.click(); setTimeout(function(){URL.revokeObjectURL(a.href)},1000); toast("Lista descargada"); });
// Delivery form
$("dService").addEventListener("change",function(){ var opt=$("dService").selectedOptions[0]; if(opt&&opt.getAttribute("data-p")) $("dTotal").value=opt.getAttribute("data-p"); });
$("addDeliveryBtn").addEventListener("click",function(){
  var client=$("dClient").value.trim(), device=$("dDevice").value.trim();
  if(!client||!device){toast("Falta cliente o equipo"); return;}
  deliveries.unshift({id:++nextId,client:client,phone:$("dPhone").value.trim(),device:device,service:$("dService").value,date:$("dDate").value,total:$("dTotal").value,advance:$("dAdvance").value,notes:$("dNotes").value.trim(),status:"Recibido"});
  saveData();
  ["dClient","dPhone","dDevice","dTotal","dAdvance","dNotes","dDate"].forEach(function(id){$(id).value=""}); $("dService").value="";
  (function(){ var t=new Date(); $("dDate").value=t.toISOString().slice(0,10); })();
  renderDeliveries(); toast("Entrega guardada — queda en este navegador");
});
// Init: fecha prometida por defecto = hoy (entrada y entregas)
(function(){ var t=new Date(); var iso=t.toISOString().slice(0,10); $("dDate").value=iso; $("eWhen").value=iso; })();
renderPrices(); syncServiceSelect(); renderDeliveries(); renderInv();

var TOOLS_REAL=[
 {
  "icon": "mm400",
  "name": "Multímetro digital Klein Tools MM400",
  "cat": "Celulares",
  "use": "Medir voltaje, continuidad y resistencia; revisar baterías, centros de carga y placas, y buscar cortos.",
  "specs": "Klein Tools MM400 · naranja/negro · V~, Hz, Ω, continuidad, diodo, capacitancia, °F, µA/mA, 10A · CAT III 600V MÁX · puntas roja/negra · entradas 10A / COM / VΩ",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "truper-set",
  "name": "Juego de desarmadores de precisión Truper",
  "cat": "Celulares",
  "use": "Abrir celulares y computadoras y quitar/poner tornillos de precisión sin barrerlos.",
  "specs": "Truper · estuche naranja · mango negro/naranja · más de 30 puntas: Torx T4–T15, Torx seguridad TS7–TS15, Phillips PH000/PH00/PH0/PH1/PH2, planos 0.7–3.5 mm, hex 0.7–3.0 mm, PZ00/PZ0/PZ1, triángulo, Y y más",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "truper-3",
  "name": "Desarmadores de precisión Truper x3",
  "cat": "Celulares",
  "use": "Quitar/poner tornillos Phillips pequeños de celulares y laptops sin barrerlos.",
  "specs": "Truper · Phillips #000, #00 y #1 · acero S2 · mango naranja/negro",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "cajas-org",
  "name": "Cajas organizadoras transparentes x2",
  "cat": "General",
  "use": "Guardar tornillos y piezas pequeñas por equipo para no perderlos ni confundirlos.",
  "specs": "2 cajas transparentes con compartimentos · para tornillos y piezas pequeñas",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "imantador",
  "name": "Imantador / desimantador para desarmadores",
  "cat": "General",
  "use": "Se pasa la punta del desarmador por un lado para imantarla (que agarre los tornillitos y no se caigan) y por el otro para desimantarla (cuando no quieres que atraiga tornillos o que afecte componentes).",
  "specs": "Bloque de plástico gris con hueco central y ranuras · un lado imanta la punta del desarmador, el otro la desimanta",
  "status": "Tengo",
  "priority": "Baja",
  "price": ""
 },
 {
  "icon": "usb-boot",
  "name": "Memorias USB booteables x2 (Windows)",
  "cat": "Computadoras",
  "use": "Instalar Windows limpio desde la USB booteable, hacer respaldos y pasar programas y drivers.",
  "specs": "2 memorias USB · una con carcasa negra, otra PCB verde desnuda con chip NAND · marcas en PCB: 2024415-001.A00, R19/R20 · capacidad no legible en la foto · USB booteable para Windows",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "ssd-m2-wd",
  "name": "SSD Western Digital M.2 512GB",
  "cat": "Computadoras",
  "use": "Cambiar o mejorar a SSD en laptops: más velocidad que un HDD al arrancar Windows y abrir programas.",
  "specs": "Western Digital M.2 · 512GB · PCB azul · etiqueta: HDD 512GB 2022/04/21, Rev: F.00, SPS: L85364-001, Date: HD2245",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "microsd-adata",
  "name": "MicroSD ADATA 512GB",
  "cat": "Celulares",
  "use": "Ampliar almacenamiento y hacer respaldos, pasar archivos, en celulares, tablets y cámaras.",
  "specs": "ADATA microSDXC 512GB · UHS-I · A1 · V10 · azul/naranja",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "ssd-kingston",
  "name": "SSD Kingston SA400S37/240G 240GB",
  "cat": "Computadoras",
  "use": "Cambiar a SSD en computadoras con disco lento: formateo + Windows más rápido.",
  "specs": "Kingston SA400S37/240G · 240GB · SATA 2.5\" · DC +5.0V 1A · serie 50026B7784870C78 · 9907154-006.A00G",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "disco-ext",
  "name": "Disco duro externo / enclosure USB 3.0",
  "cat": "Computadoras",
  "use": "Respaldar fotos y documentos de clientes antes de formatear y pasar archivos grandes.",
  "specs": "Disco duro externo / enclosure USB 3.0 negro con cable USB-A · marca no visible en la foto",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "kit-apertura",
  "name": "Kit de apertura para celulares",
  "cat": "Celulares",
  "use": "Abrir celulares y tablets sin rayar ni romper: separar pantallas y tapas con las púas y tarjetas, despegar con la cuchilla GB-5A y sacar la bandeja SIM con el extractor.",
  "specs": "2 spudgers azules · 3 púas tipo plectro (2 azules, 1 naranja) · tarjetas de apertura (ayake, Disassembly Tool Card, tarjeta de colores) · pinzas de plástico negras · cuchilla metálica GB-5A «THE OPENING TOOL» · navajas · extractor de SIM",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "ch341a",
  "name": "Programador CH341A Mini Programmer",
  "cat": "Computadoras",
  "use": "Leer y escribir el BIOS de laptops y PCs, recuperar equipos que no encienden y reprogramar chips EEPROM/flash.",
  "specs": "CH341A Mini Programmer · USB-A · socket ZIF negro TFXTDOL PAT.NO.3507448 · LEDs POWER/RUN · BIOS 25 SPI / EEPROM 24 I2C · pines TXD/RXD/GND/5V y CLK/CS/MOSI/MISO/GND/3.3V/5V",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "adaptador-18v",
  "name": "Adaptador 1.8V para CH341A",
  "cat": "Computadoras",
  "use": "Programar chips BIOS de 1.8V sin quemarlos: con 3.3V directo se dañarían.",
  "specs": "Adaptador 1.8V para CH341A · PCB verde · socket ZIF verde azulado TFXTDOL PAT.NO.3201339",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "sockets-sop",
  "name": "Adaptadores y sockets SOP para CH341A",
  "cat": "Computadoras",
  "use": "Conectar chips BIOS de distintos tamaños y pines al programador CH341A.",
  "specs": "SOP16-DIP8-300mil (OTS-28-1.27-04) · SOP8 200-209mil (OTS-20-1.27-01) · SOP8/16 150mil (OTS-16-03) · placas adaptadoras verdes 25XXX y YFT-266 K78932b5",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "pinza-sop8",
  "name": "Pinza de prueba SOP8 con cable",
  "cat": "Computadoras",
  "use": "Leer y escribir el chip BIOS sin desoldarlo de la placa (en circuito).",
  "specs": "Pinza de prueba SOP8 · cable de 8 hilos de colores · plaquita verde de 8 pines (1–8)",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "pulsera-esd",
  "name": "Pulsera antiestática ESD",
  "cat": "General",
  "use": "Descargar la estática del cuerpo antes de tocar placas y chips, para no dañar los componentes sensibles.",
  "specs": "Pulsera antiestática ESD · banda negra con velcro · placa amarilla · cable espiral negro · pinza cocodrilo metálica",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "cautin-pretul",
  "name": "Cautín Pretul tipo lápiz 30W",
  "cat": "Celulares",
  "use": "Soldar y desoldar componentes, cables, centros de carga y pines.",
  "specs": "Pretul · cautín tipo lápiz · 30 W · mango negro con etiqueta amarilla · cable negro · clavija de 2 patas",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "pasta-siler",
  "name": "Pasta para soldar SILER",
  "cat": "Celulares",
  "use": "Pasta/flux para que la soldadura corra y pegue bien y para limpiar la punta del cautín.",
  "specs": "SILER · pasta para soldar · lata azul/blanca",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "pelacables",
  "name": "Pelacables para cable de red/coaxial x2",
  "cat": "Computadoras",
  "use": "Pelar y cortar cable de red, coaxial y cableado en general sin dañar los hilos.",
  "specs": "2 pelacables/cortadores negros para cable · uno con cuchillas visibles · para cable de red/coaxial",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "estuche-phoenix",
  "name": "Estuche Phoenix Contact",
  "cat": "General",
  "use": "Guardar y transportar las herramientas Phoenix Contact ordenadas y protegidas.",
  "specs": "Phoenix Contact · estuche negro con cierre · ribete verde azulado · ventanilla para tarjeta",
  "status": "Tengo",
  "priority": "Baja",
  "price": ""
 },
 {
  "icon": "crimpadora-phoenix",
  "name": "Crimpadora Phoenix Contact CRIMPFOX CENTRUS 6S",
  "cat": "General",
  "use": "Crimpar terminales/punteras en cables, para que queden firmes y sin hilos sueltos.",
  "specs": "Phoenix Contact CRIMPFOX CENTRUS 6S · negra/verde azulado · Made in Sweden",
  "status": "Tengo",
  "priority": "Alta",
  "price": ""
 },
 {
  "icon": "punteras",
  "name": "Terminales / punteras para cable",
  "cat": "General",
  "use": "Poner la puntera en la punta del cable antes de crimpar o conectar, para que no se deshilache y el contacto quede firme.",
  "specs": "Punteras huecas para cable · bolsas con punteras azules · caja roja con punteras blancas, rojas, negras y azules",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 },
 {
  "icon": "fusibles-phoenix",
  "name": "Fusibles Phoenix Contact CM-SI-2AF (10 pcs)",
  "cat": "General",
  "use": "Repuesto de fusible de 2A para protección de equipos y circuitos.",
  "specs": "Phoenix Contact CM-SI-2AF · 10 pcs · Ord.No. 25 39 02 7 · Ch.No. 3009428311 · Date: 2021-03-11 · Made in Germany",
  "status": "Tengo",
  "priority": "Media",
  "price": ""
 }
];
var TOOLS_TEMPLATE=[
 {
  "icon": "destornillador",
  "name": "Juego de desarmadores de precisión",
  "cat": "Celulares",
  "use": "Cambiar pantalla, batería y abrir el celular sin barrer los tornillos. Incluye Phillips, Torx y Pentalobe.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 250
 },
 {
  "icon": "pinzas",
  "name": "Pinzas de precisión antiestáticas",
  "cat": "Celulares",
  "use": "Agarrar tornillos diminutos, flex y conectores sin dañar la placa ni dar estática.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 180
 },
 {
  "icon": "ventosa",
  "name": "Ventosa y púas de apertura",
  "cat": "Celulares",
  "use": "Abrir el celular y despegar la pantalla sin rayar ni quebrar el marco.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 120
 },
 {
  "icon": "calor",
  "name": "Estación de calor / pistola de aire",
  "cat": "Celulares",
  "use": "Ablandar el pegamento de pantallas y tapas, y soldar o desoldar componentes de placa.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 1200
 },
 {
  "icon": "cautin",
  "name": "Cautín / estación de soldadura",
  "cat": "Celulares",
  "use": "Soldar el puerto de carga, pines y componentes pequeños de la placa.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 600
 },
 {
  "icon": "multimetro",
  "name": "Multímetro digital",
  "cat": "Celulares",
  "use": "Medir voltaje, continuidad y cortos en batería, puerto de carga y placa.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 350
 },
 {
  "icon": "usb",
  "name": "Medidor USB de corriente",
  "cat": "Celulares",
  "use": "Ver cuánta corriente toma el celular al cargar y saber si el problema es cable, puerto o placa.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 200
 },
 {
  "icon": "plancha",
  "name": "Plancha separadora de pantallas",
  "cat": "Celulares",
  "use": "Calentar parejo el celular para quitar la pantalla pegada sin forzarla.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 800
 },
 {
  "icon": "microscopio",
  "name": "Lupa / microscopio digital",
  "cat": "Celulares",
  "use": "Ver pines doblados, soldaduras y daños de placa que a simple vista no se ven.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 700
 },
 {
  "icon": "alcohol",
  "name": "Alcohol isopropílico + cepillo",
  "cat": "Celulares",
  "use": "Limpiar placa, puerto de carga y contactos después de humedad o suciedad.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 120
 },
 {
  "icon": "destornillador",
  "name": "Juego de desarmadores para PC",
  "cat": "Computadoras",
  "use": "Abrir laptops y PC de escritorio para limpieza, RAM, disco y pasta térmica.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 300
 },
 {
  "icon": "pasta",
  "name": "Pasta térmica",
  "cat": "Computadoras",
  "use": "Cambiar la pasta del procesador cuando la compu se calienta y se apaga sola.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 150
 },
 {
  "icon": "aire",
  "name": "Aire comprimido / soplador",
  "cat": "Computadoras",
  "use": "Sacar el polvo de ventiladores y disipadores sin tocar las aspas.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 180
 },
 {
  "icon": "fuente",
  "name": "Fuente de poder de prueba",
  "cat": "Computadoras",
  "use": "Probar si la fuente de la PC entrega voltaje o si la falla es placa o RAM.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 900
 },
 {
  "icon": "usb",
  "name": "USB booteable + adaptador SATA-USB",
  "cat": "Computadoras",
  "use": "Instalar Windows, formatear y rescatar fotos y documentos de un disco.",
  "status": "Por confirmar",
  "priority": "Alta",
  "price": 250
 },
 {
  "icon": "ssd",
  "name": "SSD / RAM de prueba",
  "cat": "Computadoras",
  "use": "Descartar rápido si la falla es disco o memoria, antes de cobrar la pieza.",
  "status": "Por confirmar",
  "priority": "Baja",
  "price": 800
 },
 {
  "icon": "caja",
  "name": "Tapete magnético + organizador",
  "cat": "General",
  "use": "Poner los tornillos en orden por equipo para no perder ninguno ni confundirlos.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 150
 },
 {
  "icon": "guante",
  "name": "Pulsera antiestática / guantes",
  "cat": "General",
  "use": "Trabajar placas y componentes sin quemarlos con la estática de las manos.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 120
 },
 {
  "icon": "linterna",
  "name": "Linterna / lámpara de taller",
  "cat": "General",
  "use": "Iluminar puertos, placas y el interior de laptops y celulares.",
  "status": "Por confirmar",
  "priority": "Baja",
  "price": 200
 },
 {
  "icon": "maletin",
  "name": "Caja / maletín de herramientas",
  "cat": "General",
  "use": "Llevar las herramientas ordenadas a domicilio y que nada se pierda en el camino.",
  "status": "Por confirmar",
  "priority": "Media",
  "price": 400
 }
];
var TOOLS_DEFAULT=TOOLS_REAL.concat(TOOLS_TEMPLATE);
var TOOLS_USES={"destornillador": "Abrir el equipo y quitar/poner tornillos sin barrerlos.", "pinzas": "Agarrar tornillos, flex y conectores pequeños sin dañar la placa.", "ventosa": "Levantar la pantalla o la tapa trasera sin rayar ni quebrar el marco.", "calor": "Ablandar pegamento y soldar/desoldar componentes con aire caliente.", "cautin": "Soldar pines, puerto de carga y componentes pequeños de placa.", "multimetro": "Medir voltaje, continuidad y cortos en batería, puerto y placa.", "usb": "Medir la corriente de carga o usarlo para formateo y rescate de datos.", "plancha": "Calentar parejo para despegar la pantalla pegada sin forzarla.", "microscopio": "Ver pines, soldaduras y daños de placa que no se ven a simple vista.", "alcohol": "Limpiar placa, puerto de carga y contactos.", "pasta": "Cambiar la pasta térmica del procesador cuando se calienta.", "aire": "Sacar el polvo de ventiladores y disipadores.", "fuente": "Probar si la fuente entrega voltaje o si la falla es de placa.", "ssd": "Descartar si la falla es disco o memoria antes de cobrar la pieza.", "caja": "Guardar los tornillos en orden por equipo para no perderlos.", "guante": "Trabajar placas sin quemarlas con estática.", "linterna": "Iluminar puertos, placas e interiores oscuros.", "maletin": "Llevar las herramientas ordenadas a domicilio.", "llave": "Apretar/aflojar y hacer reparaciones generales del taller.", "mm400": "Medir voltaje, continuidad y cortos en batería, puerto y placa.", "truper-set": "Abrir celulares y computadoras con la punta exacta, sin barrer tornillos.", "truper-3": "Quitar/poner tornillos Phillips pequeños de celulares y laptops.", "cajas-org": "Guardar los tornillos en orden por equipo para no perderlos.", "imantador": "Imantar la punta del desarmador para que agarre los tornillitos, o desimantarla cuando no debe atraer.", "usb-boot": "Instalar Windows limpio, respaldar y pasar programas y drivers.", "ssd-m2-wd": "Cambiar o mejorar a SSD en laptops para más velocidad.", "microsd-adata": "Ampliar almacenamiento y pasar archivos en celulares y tablets.", "ssd-kingston": "Cambiar a SSD en computadoras con disco lento.", "disco-ext": "Respaldar fotos y documentos antes de formatear.", "kit-apertura": "Abrir celulares y tablets sin rayar ni romper, separando pantallas y tapas.", "ch341a": "Leer y escribir el BIOS de laptops y PCs, y recuperar equipos que no encienden.", "adaptador-18v": "Programar chips BIOS de 1.8V sin quemarlos con 3.3V directo.", "sockets-sop": "Conectar chips BIOS de distintos tamaños y pines al programador CH341A.", "pinza-sop8": "Leer y escribir el chip BIOS sin desoldarlo de la placa.", "pulsera-esd": "Descargar la estática del cuerpo antes de tocar placas y chips sensibles.", "cautin-pretul": "Soldar y desoldar componentes, cables, centros de carga y pines.", "pasta-siler": "Pasta/flux para que la soldadura corra y pegue bien.", "pelacables": "Pelar y cortar cable de red y coaxial sin dañar los hilos.", "estuche-phoenix": "Guardar y transportar las herramientas Phoenix Contact ordenadas.", "crimpadora-phoenix": "Crimpar terminales/punteras en cables para que queden firmes.", "punteras": "Poner la puntera en la punta del cable antes de crimpar o conectar.", "fusibles-phoenix": "Repuesto de fusible de 2A para protección de equipos y circuitos."};

/* ===== WEX FIX v1.4: herramientas, entrada de cliente, respaldo ===== */
var TOOLS_KEY="wexfix-herramientas-v1";
var tools=[]; var toolIconSel="destornillador"; var toolCat="all";
try{ var _tr=localStorage.getItem(TOOLS_KEY); if(_tr){ var _tp=JSON.parse(_tr); if(Array.isArray(_tp)&&_tp.length) tools=_tp; } }catch(e){}
if(!tools.length){ tools=TOOLS_DEFAULT.slice(); }
function saveTools(){ try{ localStorage.setItem(TOOLS_KEY, JSON.stringify(tools)); }catch(e){} }
/* v1.4: si el navegador ya tenía guardada la lista vieja, agrega arriba
   las herramientas reales de Wex que faltan, sin duplicar y sin borrar sus cambios. */
(function mergeRealTools(){ var changed=false; for(var i=TOOLS_REAL.length-1;i>=0;i--){ var r=TOOLS_REAL[i]; var found=false; for(var j=0;j<tools.length;j++){ if(tools[j].name===r.name){ found=true; break; } } if(!found){ tools.unshift({icon:r.icon,name:r.name,cat:r.cat,use:r.use,specs:r.specs,status:r.status,priority:r.priority,price:r.price}); changed=true; } } if(changed) saveTools(); })();
function toolIconName(k){ var el=document.querySelector('.icon-pick-btn[data-icon="'+k+'"]'); return el?el.getAttribute("title"):"Herramienta"; }
function suggestUse(name, icon){
  var n=(name||"").toLowerCase();
  var keys=["destornillador","pinzas","ventosa","calor","cautin","multimetro","plancha","microscopio","alcohol","pasta","aire","fuente","ssd","caja","guante","linterna","maletin","usb"];
  for(var i=0;i<keys.length;i++){ if(n.indexOf(keys[i].slice(0,5))>-1 && TOOLS_USES[keys[i]]) return TOOLS_USES[keys[i]]; }
  if(n.indexOf("desarmador")>-1) return TOOLS_USES["destornillador"];
  if(n.indexOf("soldar")>-1||n.indexOf("soldadura")>-1) return TOOLS_USES["cautin"];
  if(n.indexOf("calor")>-1||n.indexOf("aire caliente")>-1) return TOOLS_USES["calor"];
  if(n.indexOf("mult")>-1) return TOOLS_USES["multimetro"];
  if(n.indexOf("pantalla")>-1) return TOOLS_USES["plancha"];
  if(n.indexOf("bater")>-1) return TOOLS_USES["multimetro"];
  if(n.indexOf("disco")>-1||n.indexOf("ram")>-1) return TOOLS_USES["ssd"];
  if(TOOLS_USES[icon]) return TOOLS_USES[icon];
  return "Herramienta del taller: anota aquí para qué caso la usas.";
}
function renderTools(){
  var q=($("toolsSearch").value||"").toLowerCase().trim();
  var list=tools.filter(function(t){ if(toolCat!=="all"&&t.cat!==toolCat) return false; if(q&&(t.name+" "+t.use+" "+t.cat+" "+(t.specs||"")).toLowerCase().indexOf(q)===-1) return false; return true; });
  var tengo=tools.filter(function(t){return t.status==="Tengo"}).length;
  var falta=tools.filter(function(t){return t.status==="Falta"}).length;
  var porc=tools.filter(function(t){return t.status==="Por confirmar"}).length;
  $("toolsSummary").innerHTML="Tienes <b>"+tengo+"</b> · te faltan <b>"+falta+"</b> · por confirmar <b>"+porc+"</b> · total <b>"+tools.length+"</b> herramientas. Precios aproximados, por verificar.";
  if(!list.length){ $("toolsList").innerHTML='<div class="card empty"><strong>Sin herramientas aquí</strong>Prueba otro filtro o agrégala abajo.</div>'; return; }
  $("toolsList").innerHTML=list.map(function(t){
    var idx=tools.indexOf(t);
    return '<article class="tool-card"><div class="tool-top"><span class="tool-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#ic-'+esc(t.icon||"llave")+'"></use></svg></span><div style="flex:1;min-width:0"><strong>'+esc(t.name)+'</strong><small>'+esc(t.cat)+' · '+esc(toolIconName(t.icon||"llave"))+'</small></div><button class="del-btn" data-tool-del="'+idx+'" aria-label="Quitar '+esc(t.name)+'">×</button></div>'
    +'<p class="tool-use"><b>Se usa para:</b> '+esc(t.use)+'</p>'
    +(t.specs?'<p class="tool-use"><b>Especificaciones:</b> '+esc(t.specs)+'</p>':'')
    +'<div class="tool-fields"><div><label>Estado</label><select data-tool-status="'+idx+'"><option'+(t.status==="Tengo"?" selected":"")+'>Tengo</option><option'+(t.status==="Falta"?" selected":"")+'>Falta</option><option'+(t.status==="Por confirmar"?" selected":"")+'>Por confirmar</option></select></div>'
    +'<div><label>Prioridad</label><select data-tool-prio="'+idx+'"><option'+(t.priority==="Alta"?" selected":"")+'>Alta</option><option'+(t.priority==="Media"?" selected":"")+'>Media</option><option'+(t.priority==="Baja"?" selected":"")+'>Baja</option></select></div>'
    +'<div class="full"><label>Precio aprox. $ (MXN)</label><input type="number" min="0" value="'+esc(t.price==null?"":t.price)+'" data-tool-price="'+idx+'" placeholder="Aprox., por verificar"></div>'
    +'<div class="full"><label>Se usa para (editable)</label><input type="text" value="'+esc(t.use)+'" data-tool-use="'+idx+'"></div>'
    +'<div class="full"><label>Especificaciones (medida, tipo, marca)</label><input type="text" value="'+esc(t.specs||"")+'" data-tool-specs="'+idx+'" placeholder="Medida, tipo, marca si se sabe"></div></div></article>';
  }).join("");
  document.querySelectorAll("[data-tool-del]").forEach(function(b){ b.addEventListener("click",function(){ tools.splice(Number(b.getAttribute("data-tool-del")),1); saveTools(); renderTools(); toast("Herramienta quitada"); }); });
  document.querySelectorAll("[data-tool-status]").forEach(function(s){ s.addEventListener("change",function(){ tools[Number(s.getAttribute("data-tool-status"))].status=s.value; saveTools(); renderTools(); }); });
  document.querySelectorAll("[data-tool-prio]").forEach(function(s){ s.addEventListener("change",function(){ tools[Number(s.getAttribute("data-tool-prio"))].priority=s.value; saveTools(); renderTools(); }); });
  document.querySelectorAll("[data-tool-price]").forEach(function(inp){ inp.addEventListener("input",function(){ tools[Number(inp.getAttribute("data-tool-price"))].price=inp.value===""?"":Number(inp.value); saveTools(); }); });
  document.querySelectorAll("[data-tool-use]").forEach(function(inp){ inp.addEventListener("input",function(){ tools[Number(inp.getAttribute("data-tool-use"))].use=inp.value; saveTools(); }); });
  document.querySelectorAll("[data-tool-specs]").forEach(function(inp){ inp.addEventListener("input",function(){ tools[Number(inp.getAttribute("data-tool-specs"))].specs=inp.value; saveTools(); }); });
}
$("toolsSearch").addEventListener("input",renderTools);
document.querySelectorAll("#toolsChips .chip").forEach(function(c){ c.addEventListener("click",function(){ document.querySelectorAll("#toolsChips .chip").forEach(function(x){x.classList.remove("active")}); c.classList.add("active"); toolCat=c.getAttribute("data-tcat"); renderTools(); }); });
document.querySelectorAll(".icon-pick-btn").forEach(function(b){ b.addEventListener("click",function(){ document.querySelectorAll(".icon-pick-btn").forEach(function(x){x.classList.remove("sel")}); b.classList.add("sel"); toolIconSel=b.getAttribute("data-icon"); var u=$("tUse"); if(!u.value.trim()) u.value=suggestUse($("tName").value, toolIconSel); }); });
$("tSuggestBtn").addEventListener("click",function(){ $("tUse").value=suggestUse($("tName").value, toolIconSel); toast("Descripción sugerida — revísala y corrígela"); });
$("tName").addEventListener("input",function(){ var u=$("tUse"); if(!u.value.trim()) u.value=suggestUse($("tName").value, toolIconSel); });
$("tAddBtn").addEventListener("click",function(){
  var name=$("tName").value.trim(); if(!name){ toast("Escribe el nombre de la herramienta"); return; }
  var use=$("tUse").value.trim()||suggestUse(name, toolIconSel);
  tools.push({icon:toolIconSel,name:name,cat:$("tCat").value,use:use,specs:$("tSpecs").value.trim(),status:$("tStatus").value,priority:$("tPriority").value,price:$("tPrice").value===""?"":Number($("tPrice").value)});
  saveTools(); $("tName").value=""; $("tUse").value=""; $("tPrice").value=""; $("tSpecs").value=""; if(pendingToolPhoto) discardToolPhoto(); renderTools(); toast("Herramienta agregada con su dibujo digital");
});
/* Añadir con cámara: la foto es solo referencia para identificar, nunca queda como imagen de la herramienta.
   La app sola, sin internet, NO puede reconocer la foto: hay que mandarla en el chat Herramientas WEX FIX. */
var pendingToolPhoto=null; /* data URL solo en memoria: nunca se sube a ningún lado ni se guarda en localStorage */
$("tCameraBtn").addEventListener("click",function(){ $("tCameraInput").click(); });
$("tCameraInput").addEventListener("change",function(){
  var f=$("tCameraInput").files[0]; if(!f) return;
  var r=new FileReader();
  r.onload=function(){
    pendingToolPhoto=r.result;
    $("tCameraImg").src=r.result;
    $("tCameraPreview").hidden=false;
    toast("Foto lista — mándala en el chat Herramientas WEX FIX");
  };
  r.readAsDataURL(f); $("tCameraInput").value="";
});
function discardToolPhoto(){ pendingToolPhoto=null; var im=$("tCameraImg"); if(im) im.removeAttribute("src"); var pv=$("tCameraPreview"); if(pv) pv.hidden=true; }
$("tCameraDiscardBtn").addEventListener("click",function(){ discardToolPhoto(); toast("Foto descartada"); });
/* Entrada de cliente (Inicio) */
function syncEntradaService(){
  var sel=$("eService"); var cur=sel.value;
  sel.innerHTML='<option value="">Servicio…</option>'+services.map(function(s){return '<option value="'+esc(s.name)+'" data-p="'+esc(s.price)+'">'+esc(s.name)+(s.price?' — '+money(s.price):'')+'</option>'}).join("");
  if(cur) sel.value=cur;
}
$("eService").addEventListener("change",function(){ var opt=$("eService").selectedOptions[0]; if(opt&&opt.getAttribute("data-p")&&!isNaN(Number(opt.getAttribute("data-p")))) $("eTotal").value=opt.getAttribute("data-p"); });
$("eAddBtn").addEventListener("click",function(){
  var client=$("eClient").value.trim(), device=$("eDevice").value.trim();
  if(!client||!device){ toast("Falta cliente o equipo"); return; }
  var notes=[$("eFault").value.trim(),$("eSince").value.trim()?("Desde: "+$("eSince").value.trim()):"", $("eDamage").value, $("eType").value?("Tipo: "+$("eType").value):"", $("eNotes").value.trim()].filter(Boolean).join(" · ");
  deliveries.unshift({id:++nextId,client:client,phone:$("ePhone").value.trim(),device:device,service:$("eService").value,date:$("eWhen").value,total:$("eTotal").value,advance:$("eAdvance").value,notes:notes,status:"Recibido"});
  saveData();
  ["eClient","ePhone","eDevice","eFault","eSince","eTotal","eAdvance","eNotes"].forEach(function(id){$(id).value=""}); $("eService").value=""; $("eDamage").value="";
  (function(){ $("eWhen").value=new Date().toISOString().slice(0,10); })();
  renderDeliveries(); toast("Guardado — ya está en Entregas");
  document.querySelector('.tab[data-tab="entregas"]').click();
});
/* Exportar / Importar JSON */
$("exportBtn").addEventListener("click",function(){
  var data={app:"WEX FIX",version:"1.8",exportedAt:new Date().toISOString(),
    preciosEntregas:JSON.parse(localStorage.getItem("taller-precios-entregas-v1")||"null"),
    inventario:JSON.parse(localStorage.getItem("taller-inventario-srjtek-v1")||"null"),
    herramientas:JSON.parse(localStorage.getItem("wexfix-herramientas-v1")||"null"),
    guias:JSON.parse(localStorage.getItem("wexfix-guias-v1")||"null")};
  var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json;charset=utf-8"});
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="wex-fix-respaldo.json"; a.click(); setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
  toast("Respaldo descargado — pásalo al otro dispositivo");
});
$("importBtn").addEventListener("click",function(){ $("importFile").click(); });
$("importFile").addEventListener("change",function(){
  var f=$("importFile").files[0]; if(!f) return;
  var r=new FileReader();
  r.onload=function(){
    try{
      var d=JSON.parse(r.result);
      if(d.preciosEntregas) localStorage.setItem("taller-precios-entregas-v1", JSON.stringify(d.preciosEntregas));
      if(d.inventario) localStorage.setItem("taller-inventario-srjtek-v1", JSON.stringify(d.inventario));
      if(d.herramientas) localStorage.setItem("wexfix-herramientas-v1", JSON.stringify(d.herramientas));
      if(d.guias) localStorage.setItem("wexfix-guias-v1", JSON.stringify(d.guias));
      toast("Respaldo importado — recargando"); setTimeout(function(){ location.reload(); },800);
    }catch(e){ toast("Ese archivo no es un respaldo válido de WEX FIX"); }
  };
  r.readAsText(f); $("importFile").value="";
});

/* ===== Guías (wexfix-guias-v1) + mensaje SRJTEK ===== */
var GUIDES_KEY="wexfix-guias-v1";
var guides=[];
try{ var _gr=localStorage.getItem(GUIDES_KEY); if(_gr){ var _gp=JSON.parse(_gr); if(Array.isArray(_gp)&&_gp.length) guides=_gp; } }catch(e){}
if(!guides.length){ guides=[
 {title:"Diagnóstico paso a paso (esta app)",link:"",device:"General",note:"Guía interna del taller: está en la pestaña Diagnóstico, funciona sin internet."},
 {title:"iFixit — referencia de reparación por modelo",link:"https://www.ifixit.com/",device:"General",note:"Referencia externa recomendada: busca el modelo exacto. Solo enlaces, necesita internet."}
]; }
function saveGuides(){ try{ localStorage.setItem(GUIDES_KEY, JSON.stringify(guides)); }catch(e){} }
function renderGuides(){
  if(!guides.length){ $("guidesList").innerHTML='<div class="card empty"><strong>Sin guías todavía</strong>Agrega la primera con el formulario de abajo.</div>'; return; }
  $("guidesList").innerHTML=guides.map(function(g,i){
    var link=g.link?'<a class="btn btn-ghost" href="'+esc(g.link)+'" target="_blank" rel="noopener">Abrir guía ↗</a>':'<span class="pill pill-entregado">Guía interna</span>';
    return '<article class="ticket"><div class="ticket-top"><div><h4>'+esc(g.title)+'</h4><p>'+esc(g.device)+(g.note?' · '+esc(g.note):'')+'</p></div><div style="display:flex;gap:6px;flex-wrap:wrap">'+link+'<button class="btn btn-ghost" data-guide-del="'+i+'">Borrar</button></div></div></article>';
  }).join("");
  document.querySelectorAll("[data-guide-del]").forEach(function(b){ b.addEventListener("click",function(){ guides.splice(Number(b.getAttribute("data-guide-del")),1); saveGuides(); renderGuides(); toast("Guía quitada"); }); });
}
$("gAddBtn").addEventListener("click",function(){
  var title=$("gTitle").value.trim(); if(!title){ toast("Escribe el título de la guía"); return; }
  guides.push({title:title,link:$("gLink").value.trim(),device:$("gDevice").value,note:$("gNote").value.trim()});
  saveGuides(); $("gTitle").value=""; $("gLink").value=""; $("gNote").value=""; renderGuides(); toast("Guía agregada");
});
renderGuides();
$("copySrjtekBtn").addEventListener("click",function(){ copyText($("srjtekMsg").textContent); });
/* Service worker: solo cuando se sirve por http(s), no en file:// */
if("serviceWorker" in navigator && (location.protocol==="http:"||location.protocol==="https:")){
  window.addEventListener("load",function(){ navigator.serviceWorker.register("sw.js").catch(function(){}); });
}
syncEntradaService();
renderTools();
