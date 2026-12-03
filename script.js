const modules = [
{n:'01',title:'Clientes / Marcas',desc:'Cada cliente con sus marcas y una ficha completa por marca. Cargalas a mano o importalas desde Excel, CSV o PDF.',long:'Cargá al cliente con su razón social, CUIT y datos de contacto, y asignale sus marcas: un mismo cliente puede tener varias (por ejemplo, dos restaurantes y un gimnasio). Cada marca tiene su ficha con rubro, público, tono, colores y logos, y la IA usa esos datos como contexto para generar contenido a medida. Podés importar tus marcas desde Excel, CSV o PDF, conectar su Instagram (y usar su foto de perfil como logo), sumar el calendario de Google y los links de Drive, y armar su link en la bio: una página con todos sus links para Instagram, con visitas y clics.',image:'imagenes/clientes-marcas.png',video:'videos/marcas.mp4',color:'var(--violet-light)',bg:'rgba(92,27,87,.25)',icon:'<circle cx="9" cy="7" r="3.2"/><path d="M2.5 19c0-3.6 2.9-6.4 6.5-6.4s6.5 2.8 6.5 6.4"/><circle cx="17" cy="6" r="2.4"/><path d="M14.5 12.6c2.9.3 5 2.6 5 5.5"/>'},
  {n:'02',title:'Calendario',desc:'Planificá y programá las publicaciones mes a mes. Fotos, carruseles, reels e historias, y se publican solas a su hora.',long:'Planificá y programá las publicaciones mes a mes, con su estado (borrador, en revisión, aprobado, programado). Subí imágenes (carruseles de hasta 10) o videos para reels e historias directo desde la publicación, o elegilos de Archivos. Arrastrá las piezas para mover la fecha y conversá con el equipo y el cliente en los comentarios de cada una. Con Instagram conectado, las programadas se publican solas a su hora. También ves las reuniones y las tareas, y podés cambiarles el estado sin salir del calendario.',image:'imagenes/calendario.png',video:'videos/calendario.mp4',color:'var(--pink)',bg:'rgba(214,135,183,.18)',icon:'<rect x="3" y="4.5" width="18" height="16" rx="2.4"/><path d="M3 9.5h18"/><path d="M7.5 2.5v4M16.5 2.5v4"/>'},
  {n:'03',title:'Centro de IA',desc:'Las funciones de IA en un lugar: ideas, copys, hooks, carruseles y análisis estratégicos, siempre con el contexto real de tu marca.',long:'Elegí una función y el Centro de IA te explica para qué sirve y qué te va a generar. Crea ideas, copys, hooks y carruseles a partir de la ficha y la estrategia de la marca; con «Copy de slides» la IA mira las imágenes de tu carrusel para escribir el copy de cada una, y con «A partir de una idea previa» tomás algo de la Biblioteca que funcionó y generás una pieza nueva. También arma análisis estratégicos: oportunidades de crecimiento, estrategia mensual, FODA, buyer persona y pilares de contenido.',image:'imagenes/centro-de-ia.png',video:'videos/centro-de-ia.mp4',color:'var(--orange-light)',bg:'rgba(232,91,30,.18)',icon:'<path d="M12 2.5l2.1 4.5 4.9.7-3.5 3.5.8 5-4.3-2.3-4.3 2.3.8-5-3.5-3.5 4.9-.7z"/>'},
   {n:'04',title:'Bibliotecas',desc:'Guarda absolutamente todas las generaciones hechas con IA, en una sola biblioteca con filtros.',long:'Todo lo que generás con el Centro de IA queda guardado en una sola biblioteca con filtros (por marca y por tipo: ideas de contenido, copys, estrategias, análisis, y más). Puntuá cada generación de 1 a 5, y compartila por WhatsApp directo desde ahí.',image:'imagenes/bibliotecas.png',video:'videos/bibliotecas.mp4',color:'var(--cream)',bg:'rgba(244,240,170,.16)',icon:'<path d="M4 4h5.5v16H4z"/><path d="M11.5 4H16a2 2 0 012 2v12a2 2 0 01-2 2h-4.5z"/><path d="M9.5 8h0M9.5 12h0"/>'},
  {n:'05',title:'Producción',desc:'Las tareas del equipo por publicación, en un tablero tipo Trello con checklist y comentarios.',long:'Armá las tareas de cada publicación (diseño, redacción, edición, revisión interna o del cliente, u otro tipo que nombres vos) y asignalas al equipo. El tablero tiene cinco columnas: Pendiente, En curso, En revisión, Rechazada y Hecha. Cada tarea lleva responsable, fecha, checklist y comentarios del equipo.',image:'imagenes/produccion.png',video:'videos/produccion.mp4',color:'var(--pink)',bg:'rgba(214,135,183,.18)',icon:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'},
  {n:'06',title:'Archivos',desc:'Toda tu multimedia y tus notas, por marca. Con carpetas, links de Drive y documentos como en Word.',long:'Subí fotos, videos y documentos por marca, ordenados en carpetas. Sumá links de Google Drive con nombre («Fotos», «Contratos») o elegí archivos de Drive sin descargarlos ni volver a subirlos: ContentOS guarda el link y cada persona lo abre con sus permisos de Drive. Las Notas funcionan como un documento de Word, con la barra de formato siempre a mano. Los videos grandes se suben por partes.',image:'imagenes/archivos.png',video:'videos/archivos.mp4',color:'var(--orange-light)',bg:'rgba(232,91,30,.18)',icon:'<path d="M4 6.5A2.5 2.5 0 016.5 4h4l2 2.5H19a2 2 0 012 2v9a2.5 2.5 0 01-2.5 2.5h-12A2.5 2.5 0 014 17.5z"/>'},  {n:'07',title:'Aprobaciones',desc:'Tu cliente aprueba o pide cambios desde un link, sin cuenta y sin WhatsApp. Todo queda registrado.',long:'Mandá las publicaciones a revisión y tu cliente las ve desde su celular con un link, sin crear cuenta: mira la pieza completa (carrusel incluido) y la aprueba o pide cambios con su nombre. Vos ves cuándo abrió el link y podés generar uno nuevo o desactivarlo. En el Centro de Aprobaciones, el equipo ve cada publicación en revisión, aprobada o rechazada, con todos los cambios registrados. Con marca propia, el portal y los PDF salen con el logo y el color de tu agencia.',image:'imagenes/aprobaciones.png',video:'videos/aprobaciones.mp4',color:'var(--cream)',bg:'rgba(244,240,170,.16)',icon:'<path d="M9 12.5l2.2 2.2L16 9.5"/><circle cx="12" cy="12" r="9.2"/>'},
  {n:'08',title:'Métricas reales de Instagram',desc:'Visualizaciones, alcance e interacciones de Instagram, con los mismos números que Meta Business Suite.',long:'Los números de cada publicación de los últimos 90 días, iguales a los de Meta Business Suite —visualizaciones, alcance, interacciones y más— y actualizados dos veces por día. Además te muestra el mejor horario y el mejor formato para publicar, los hashtags que más funcionan y compara dos períodos.',image:'imagenes/metricas.png',video:'videos/metricas.mp4',color:'var(--violet-light)',bg:'rgba(92,27,87,.25)',icon:'<path d="M4 19V10M11 19V5M18 19v-7"/><path d="M3 19h18"/>'},
{n:'09',title:'IA de Métricas',desc:'La IA interpreta tus números en lenguaje claro: qué funciona, qué no y qué conviene hacer.',long:'Elegís la marca y el período, y la IA lee las métricas y te devuelve la interpretación y las recomendaciones, en lenguaje claro. Los números los calcula el sistema, no la IA; el análisis de campañas pagas está en el módulo Campañas.',image:'imagenes/ia-metricas.png',video:'videos/ia-metricas.mp4',color:'var(--pink)',bg:'rgba(214,135,183,.18)',icon:'<path d="M4 4h16v13.5H8.5L4 21z"/><path d="M8 9h8M8 12.5h5"/>'}, 
 {n:'10',title:'Notificaciones',desc:'Te avisa lo importante sin que tengas que revisar todo. Vos elegís qué avisos recibir y cada cuántos días.',long:'Elegís qué avisos querés recibir y cada cuántos días: Instagram desconectado, aprobaciones pendientes, días sin publicar, cobro por vencer, cobro vencido, sin contenido programado, entre otros. Cada aviso se prende y apaga por separado.',image:'imagenes/automatizaciones.png',color:'var(--orange-light)',bg:'rgba(232,91,30,.18)',icon:'<path d="M12 3a5 5 0 00-5 5v3.5c0 1-.4 2-1.2 2.7L4 16h16l-1.8-1.8c-.8-.7-1.2-1.7-1.2-2.7V8a5 5 0 00-5-5z"/><path d="M9.5 19a2.5 2.5 0 005 0"/>'},
 {n:'11',title:'Estrategia',desc:'El plan general de la marca: objetivo, público, tono y pilares de contenido.',long:'La estrategia es la base de toda la marca: objetivo, público objetivo, tono de comunicación y pilares de contenido. No es un campo decorativo — es el contexto que usa el Centro de IA para generar todo, así que cuanto más completa esté, mejores resultados devuelve.',image:'imagenes/estrategia.png',video:'videos/estrategia.mp4',color:'var(--violet-light)',bg:'rgba(92,27,87,.25)',icon:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'},
  {n:'12',title:'Vista previa de Instagram',desc:'Previsualizá cómo se va a ver el feed antes de publicar nada.',long:'Antes de programar una publicación, podés ver cómo va a quedar dentro del feed de Instagram de la marca — así el equipo revisa el orden y la estética general del perfil antes de que algo salga publicado.',image:'imagenes/vista-previa-instagram.png',color:'var(--pink)',bg:'rgba(214,135,183,.18)',icon:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 7h4M10 11h4M10 15h2"/>'},
  {n:'13',title:'Campañas',desc:'Ayuda con campañas de tres maneras: ideas nuevas, análisis de una campaña paga y análisis de una orgánica.',long:'Generá con IA ideas para una campaña nueva. Para una campaña paga, subís el reporte del Administrador de anuncios de Meta y la IA te devuelve un informe y recomendaciones. Para una campaña orgánica, elegís un período y la IA analiza cómo le fue y te devuelve un informe. No hay conexión directa con Meta Ads ni Google Ads: el análisis de pagas es por reporte subido.',image:'imagenes/campanas.png',video:'videos/campanas.mp4',color:'var(--orange-light)',bg:'rgba(232,91,30,.18)',icon:'<path d="M3 10v4a1 1 0 001 1h2l4 4V5L6 9H4a1 1 0 00-1 1z"/><path d="M15 8.5a4 4 0 010 7"/>'},
  {n:'14',title:'Reuniones',desc:'Agendá reuniones presenciales o virtuales, también recurrentes, y mirá en el mismo lugar los eventos de tu Google Calendar.',long:'Agendá reuniones presenciales o virtuales de cada marca. Pueden repetirse cada semana, cada dos semanas o cada mes, con o sin fecha de fin, y podés editar o cancelar solo una fecha o toda la serie. Si conectás el calendario de Google de la marca (solo lectura), sus eventos aparecen mezclados por fecha, con botón para unirte a la Meet. Y los recordatorios te avisan «mañana tenés reunión».',image:'imagenes/reuniones.png',video:'videos/reuniones.mp4',color:'var(--cream)',bg:'rgba(244,240,170,.16)',icon:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18"/><circle cx="9" cy="14" r="1.6"/><path d="M6.5 18c0-1.6 1.1-2.6 2.5-2.6s2.5 1 2.5 2.6"/>'},
{n:'15',title:'Informe mensual',desc:'Informes específicos de cada marca, en PDF y con la marca de tu agencia.',long:'Pedí el informe que necesitás para cada marca y descargalo en PDF, con el logo y el color de tu agencia si tenés marca propia.',image:'imagenes/informe.png',color:'var(--violet-light)',bg:'rgba(92,27,87,.25)',icon:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 12h6M9 15h6M9 9h3"/>'},    
{n:'16',title:'Contabilidad',desc:'No solo cuánto te tienen que pagar — también en qué se te va la plata y qué cliente realmente te conviene.',long:'Cargás los egresos (herramientas, pauta, servicios, freelance) en una grilla tipo Excel, con los gastos recurrentes sugeridos solos cada mes. Cargando las horas que trabajás por marca, calcula margen, costo por hora efectivo y rentabilidad — con un ranking de clientes que te muestra cuál parece bueno pero en realidad no te conviene. También armás presupuestos y contratos: le mandás un link al cliente y acepta, rechaza o confirma sin crear cuenta. Los datos de plata los ve solo el Administrador.',image:'imagenes/contabilidad.png',video:'videos/contabilidad.mp4',color:'var(--pink)',bg:'rgba(214,135,183,.18)',icon:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1.4 1.2-2.2 2.5-2.2s2.5.7 2.5 1.8-1 1.6-2.5 1.9-2.5.8-2.5 1.9 1.1 1.8 2.5 1.8 2.5-.8 2.5-2.2"/>'},
];
const roles = [
  {t:'Administrador',d:'Ve y gestiona todo: marcas, equipo, permisos y facturación de la agencia.',long:'El Administrador es dueño o gerente de la agencia: puede gestionar marcas, equipo, permisos y facturación, y es el único rol que puede eliminar cosas. Ve absolutamente todo dentro de su agencia.',can:['Gestiona marcas, equipo, permisos y facturación','Único rol que puede eliminar cosas','Ve absolutamente todo dentro de la agencia','Es el único que ve los datos de plata (Contabilidad)'],color:'var(--violet-light)',icon:'<path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6z"/>'},
  {t:'Community Manager',d:'Planifica el calendario, coordina tareas y arma la estrategia de cada marca.',long:'El Community Manager opera el día a día: crea y edita marcas, estrategia y contenido, arma tareas para el equipo, genera con el Centro de IA y ve las métricas de cada marca.',can:['Crea y edita marcas, estrategia y contenido','Arma y asigna tareas al equipo','Genera con el Centro de IA','Ve las métricas de cada marca'],color:'var(--pink)',icon:'<rect x="3" y="4.5" width="18" height="16" rx="2.4"/><path d="M3 9.5h18"/>'},
  {t:'Diseñador',d:'Sube el material a Archivos y deja las piezas listas para cada publicación.',long:'El Diseñador trabaja sobre Archivos y las tareas de producción que le asignan. Ve el calendario y las marcas, pero no edita la estrategia ni el contenido escrito.',can:['Sube y organiza material en Archivos','Resuelve las tareas de producción asignadas','Ve calendario y marcas','No edita estrategia ni contenido escrito'],color:'var(--orange-light)',icon:'<circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/>'},
  {t:'Copywriter',d:'Escribe y guarda copys, hooks y guiones en la Biblioteca de Copys.',long:'El Copywriter trabaja el contenido escrito del calendario: copys, hooks y guiones de carrusel, usando también la IA de Contenido, además de sus propias tareas de producción.',can:['Escribe copys, hooks y guiones de carrusel','Usa la IA de Contenido','Guarda todo en la Biblioteca de Copys','Resuelve sus tareas de producción'],color:'var(--cream)',icon:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>'},
  {t:'Analista',d:'Sigue las métricas reales y arma los informes mensuales de cada marca.',long:'El Analista tiene acceso de solo lectura a las métricas, la IA de Métricas y los Informes de cada marca — su trabajo es leer los números e interpretarlos, no editar contenido.',can:['Acceso de solo lectura a métricas, IA de Métricas e Informes','Interpreta los números de cada marca','No edita contenido'],color:'var(--violet-light)',icon:'<path d="M4 19V10M11 19V5M18 19v-7"/><path d="M3 19h18"/>'},
  {t:'Cliente',d:'Ve solo lo de su marca: aprueba o pide cambios y sigue sus informes. También puede hacerlo desde un link, sin cuenta.',long:'El Cliente ve únicamente lo de su propia marca: sus publicaciones (sin borradores), que aprueba o rechaza con un motivo, y sus informes. También puede hacerlo desde un link, sin crear cuenta. No ve nada más de la agencia.',can:['Ve solo las publicaciones y los informes de su marca','Aprueba o pide cambios con su nombre','Puede entrar por un link, sin cuenta','No ve nada más de la agencia'],color:'var(--pink)',icon:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'},
];
// ---------- ver todos los módulos ----------
const modShowMoreBtn = document.getElementById('modShowMoreBtn');
if(modShowMoreBtn){
  modShowMoreBtn.addEventListener('click', () => {
    document.querySelectorAll('.mod-extra').forEach((el, i) => {
      setTimeout(() => el.classList.add('mod-extra-visible'), i * 60);
    });
    modShowMoreBtn.style.display = 'none';
  });
}
// ---------- modal de módulo ----------
const modModal = document.getElementById('modModal');
const modModalMedia = document.getElementById('modModalMedia');
const modModalNum = document.getElementById('modModalNum');
const modModalTitle = document.getElementById('modModalTitle');
const modModalDesc = document.getElementById('modModalDesc');
const modModalClose = document.getElementById('modModalClose');

const openModModal = (i) => {
  const m = modules[i];
  modModalNum.textContent = 'Módulo ' + m.n;
  modModalTitle.textContent = m.title;
  modModalDesc.textContent = m.long || m.desc;
  if(m.video && m.image){
    modModalMedia.innerHTML = `
      <img src="${m.image}" alt="Captura del módulo ${m.title}" class="mod-modal-img active">
      <video src="${m.video}" muted loop playsinline preload="metadata" class="mod-modal-video"></video>
      <div class="mod-modal-toggle">
        <button type="button" class="mod-modal-toggle-btn active" data-show="image">Foto</button>
        <button type="button" class="mod-modal-toggle-btn" data-show="video">Video</button>
      </div>`;
    const videoEl = modModalMedia.querySelector('.mod-modal-video');
    const imgEl = modModalMedia.querySelector('.mod-modal-img');
    modModalMedia.querySelectorAll('.mod-modal-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modModalMedia.querySelectorAll('.mod-modal-toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if(btn.dataset.show === 'video'){
          videoEl.classList.add('active'); imgEl.classList.remove('active'); videoEl.play();
        }else{
          videoEl.classList.remove('active'); imgEl.classList.add('active'); videoEl.pause();
        }
      });
    });
  }else if(m.video){
    modModalMedia.innerHTML = `<video src="${m.video}" autoplay muted loop playsinline class="mod-modal-video active"></video>`;
  }else if(m.image){
    modModalMedia.innerHTML = `<img src="${m.image}" alt="Captura del módulo ${m.title}">`;
  }else{
    modModalMedia.innerHTML = `
      <div class="mod-modal-placeholder" style="--pcolor:${m.color}">
        <div class="mod-modal-placeholder-icon"><svg viewBox="0 0 24 24">${m.icon}</svg></div>
        <span>Vista previa próximamente</span>
      </div>`;
  }
  modModal.classList.add('open');
  document.body.style.overflow = 'hidden';
};
const closeModModal = () => {
  if(!modModal) return;
  const v = modModalMedia.querySelector('video');
  if(v) v.pause();
  modModal.classList.remove('open');
  document.body.style.overflow = '';
};

// Nota: las .mod-card ahora son links directos a /funciones/*.html (ver index.html).
// El modal de módulo (openModModal/closeModModal) queda sin uso por ahora, a propósito.
if(modModalClose && modModal){
  modModalClose.addEventListener('click', closeModModal);
  modModal.addEventListener('click', (e) => { if(e.target === modModal) closeModModal(); });
}
document.addEventListener('keydown', (e) => { if(e.key === 'Escape'){ closeModModal(); closeRoleModal(); closeNavMega(); } });

// ---------- modal de rol ----------
const roleModal = document.getElementById('roleModal');
const roleModalNum = document.getElementById('roleModalNum');
const roleModalTitle = document.getElementById('roleModalTitle');
const roleModalDesc = document.getElementById('roleModalDesc');
const roleModalList = document.getElementById('roleModalList');
const roleModalClose = document.getElementById('roleModalClose');

const openRoleModal = (i) => {
  const r = roles[i];
  roleModalNum.textContent = 'Rol';
  roleModalTitle.textContent = r.t;
  roleModalDesc.textContent = r.long || r.d;
  roleModalList.innerHTML = (r.can || []).map(c => `<li>${c}</li>`).join('');
  roleModal.classList.add('open');
  document.body.style.overflow = 'hidden';
};
const closeRoleModal = () => {
  if(!roleModal) return;
  roleModal.classList.remove('open');
  document.body.style.overflow = '';
};
document.querySelectorAll('.role-card').forEach(card => {
  card.addEventListener('click', () => openRoleModal(Number(card.dataset.index)));
  card.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openRoleModal(Number(card.dataset.index)); }
  });
});
if(roleModalClose && roleModal){
  roleModalClose.addEventListener('click', closeRoleModal);
  roleModal.addEventListener('click', (e) => { if(e.target === roleModal) closeRoleModal(); });
}


document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      if(o !== item){ o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; o.querySelector('.faq-q').setAttribute('aria-expanded','false'); }
    });
    if(isOpen){
      item.classList.remove('open'); answer.style.maxHeight = null; btn.setAttribute('aria-expanded','false');
    }else{
      item.classList.add('open'); answer.style.maxHeight = answer.scrollHeight + 'px'; btn.setAttribute('aria-expanded','true');
    }
  });
});
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
});
// ---------- menú mobile ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if(navToggle && navLinks){
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    });
  });
}
// ---------- mega-menú "Funciones" ----------
const navMegaItem = document.getElementById('navMegaItem');
const navMegaTrigger = document.getElementById('navMegaTrigger');
let navMegaCloseTimer = null;
const closeNavMega = () => {
  if(!navMegaItem) return;
  clearTimeout(navMegaCloseTimer);
  navMegaItem.classList.remove('open');
  navMegaTrigger.setAttribute('aria-expanded','false');
};
if(navMegaItem && navMegaTrigger){
  const openNavMega = () => {
    clearTimeout(navMegaCloseTimer);
    navMegaItem.classList.add('open');
    navMegaTrigger.setAttribute('aria-expanded','true');
  };
  // panel desplegable (escritorio, con mouse) vs. acordeón dentro del menú hamburguesa (<=900px o táctil)
  const hoverMenu = () => window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)').matches;
  navMegaTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    // con mouse el panel ya se abrió al pasar por encima: el clic solo lo asegura abierto,
    // si no, el clic lo cerraba justo cuando el usuario iba a elegir una opción
    if(hoverMenu()){ openNavMega(); return; }
    navMegaItem.classList.contains('open') ? closeNavMega() : openNavMega();
  });
  navMegaItem.addEventListener('mouseenter', () => { if(hoverMenu()) openNavMega(); });
  navMegaItem.addEventListener('mouseleave', () => {
    if(!hoverMenu()) return;
    // pequeño margen por si el cursor se sale un instante del panel
    clearTimeout(navMegaCloseTimer);
    navMegaCloseTimer = setTimeout(closeNavMega, 250);
  });
  document.addEventListener('click', (e) => {
    if(!navMegaItem.contains(e.target)) closeNavMega();
  });
  // si la página scrollea con el panel abierto, se cierra para no quedar flotando sobre el contenido
  window.addEventListener('scroll', () => { if(hoverMenu()) closeNavMega(); }, {passive:true});
}
// ---------- contador animado (KPIs de métricas) ----------
function fmtCount(el, n){
  const decimals = Number(el.dataset.decimals || 0);
  return n.toLocaleString('es-AR', {minimumFractionDigits:decimals, maximumFractionDigits:decimals}) + (el.dataset.suffix || '');
}
function animateCount(el){
  const target = parseFloat(el.dataset.count);
  const dur = 1400;
  const start = performance.now();
  // si el elemento sale y vuelve a entrar a mitad de la animación, la corrida vieja se corta
  const run = (el._countRun = (el._countRun || 0) + 1);
  const tick = (now) => {
    if(run !== el._countRun) return;
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmtCount(el, target * eased);
    if(p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function resetCount(el){
  el._countRun = (el._countRun || 0) + 1;
  el.textContent = fmtCount(el, 0);
}
// Las animaciones de entrada se repiten cada vez que el bloque vuelve a la pantalla:
// entran al superar el 15% visible y se "rearman" recién cuando el bloque salió del todo,
// así no parpadean en el borde.
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.intersectionRatio >= .15){
      if(!e.target._onScreen){
        e.target._onScreen = true;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(animateCount);
      }
    } else if(!e.isIntersecting && e.target._onScreen){
      e.target._onScreen = false;
      e.target.classList.remove('in');
      e.target.querySelectorAll('[data-count]').forEach(resetCount);
    }
  });
}, {threshold:[0, .15]});
document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));
// ---------- permisos por rol: mockup interactivo ----------
document.querySelectorAll('.perm-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const on = btn.classList.toggle('on');
    btn.setAttribute('aria-pressed', on);
  });
});
document.querySelectorAll('.perm-role-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.perm-role-btn').forEach(b => {
      b.classList.toggle('on', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    document.querySelectorAll('.perm-panel').forEach(panel => {
      panel.classList.toggle('on', panel.dataset.rolePanel === btn.dataset.role);
    });
  });
});
const permReset = document.getElementById('permReset');
if(permReset){
  permReset.addEventListener('click', () => {
    document.querySelectorAll('.perm-toggle').forEach(btn => {
      const on = btn.dataset.default === 'on';
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  });
}
// ---------- formulario de contacto → WhatsApp ----------
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    const phone = document.getElementById('cfPhone').value.trim();
    const msg = document.getElementById('cfMsg').value.trim();
    let text = `Hola, soy ${name} (${email}).`;
    if(phone) text += ` Mi WhatsApp: ${phone}.`;
    text += msg ? ` ${msg}` : ' Quiero pedir una demo de ContentOS.';
    window.open('https://wa.me/5493534134593?text=' + encodeURIComponent(text), '_blank');
  });
}

// ---------- subpáginas: paso a paso con pestañas (capturas) ----------
document.querySelectorAll('.shot-steps').forEach(box => {
  const tabs = box.querySelectorAll('.shot-steps-tab');
  const panes = box.querySelectorAll('.shot-steps-pane');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const i = Number(tab.dataset.step);
      tabs.forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-selected', j === i); });
      panes.forEach((p, j) => p.classList.toggle('on', j === i));
    });
  });
});

// ---------- subpáginas: ampliar una captura al hacer clic ----------
const zoomOverlay = document.getElementById('zoomOverlay');
if(zoomOverlay){
  const zoomImg = zoomOverlay.querySelector('img');
  const closeZoom = () => {
    zoomOverlay.classList.remove('open');
    zoomOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-zoom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      zoomImg.src = btn.dataset.zoom;
      zoomImg.alt = img ? img.alt : '';
      zoomOverlay.classList.add('open');
      zoomOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  zoomOverlay.addEventListener('click', closeZoom);
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeZoom(); });
}
