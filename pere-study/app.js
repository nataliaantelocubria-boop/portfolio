const API="https://ishrgypkeypnmmjzngdo.supabase.co/functions/v1/pere-study";
const KEY="ps_7f4a91c2d8e64b1fa9e3";

const topics={
'1':{name:'Conceptos básicos y organización de datos',items:['Para qué sirve la estadística','Método científico','Descriptiva vs. inferencial','Población y muestra','Parámetro y estadístico','Variables cualitativas y cuantitativas','Nominal y ordinal / cuasicuantitativa','Discreta y continua','Escalas: nominal, ordinal, intervalo y razón','Frecuencia absoluta','Frecuencia relativa y porcentaje','Frecuencia acumulada','Intervalos','Límites aparentes y exactos','Punto medio y amplitud','Barras, sectores e histograma','Centro, variabilidad y forma']},
'2':{name:'Tendencia central y posición',items:['Media','Media con tabla de frecuencias','Media con datos agrupados','Propiedades de la media','Mediana','Mediana con datos agrupados','Moda','Unimodal, bimodal y multimodal','Elegir media, mediana o moda','Efecto de valores extremos','Percentiles','Percentiles con datos agrupados','Cuartiles','Deciles','Md = P50 = Q2 = D5','Interpretación de posición']},
'3':{name:'Variabilidad y forma',items:['Concepto de variabilidad','Rango','Varianza','Cuasivarianza','Desviación típica','Coeficiente de variación','Amplitud intercuartil','Valores atípicos','Regla 1,5 × AIQ','Diagrama de caja / boxplot','Asimetría','Asimetría de Pearson','Asimetría de Fisher','Curtosis','Meso, lepto y platicúrtica','Puntuación diferencial','Puntuación típica Z','Comparación de puntuaciones Z']},
'4':{name:'Relación entre variables I',items:['Dos variables cualitativas','Tabla de contingencia','Frecuencias conjuntas y marginales','Barras conjuntas','Independencia','Frecuencias esperadas','Chi-cuadrado','Coeficiente de contingencia C','V de Cramer','Coeficiente phi','Relación entre variables ordinales','Rangos','Spearman','Interpretación de la asociación']},
'5':{name:'Relación entre variables II',items:[]},
'6':{name:'Probabilidad',items:[]},
'7':{name:'Variables aleatorias y modelos discretos',items:[]},
'8':{name:'Modelos continuos',items:[]},
'9':{name:'Muestreo y distribuciones muestrales',items:[]},
'10':{name:'Estimación y tamaño muestral',items:[]}
};

const materials={
'1':[
 {type:'TEMARIO',title:'Apuntes · Temas 1 y 2',url:'pdfs/001-temas-1-2-apuntes.pdf'},
 {type:'PRÁCTICA',title:'Ejercicios de dudas · Tema 1',url:'pdfs/002-tema-1-ejercicios-dudas.pdf'},
 {type:'SOLUCIONES',title:'Ejercicios resueltos · Tema 1',url:'pdfs/003-tema-1-ejercicios-resueltos.pdf'},
 {type:'TEST',title:'Test tipo examen · Tema 1',url:'pdfs/004-tema-1-test.pdf'},
 {type:'SOLUCIONES',title:'Test resuelto · Tema 1',url:'pdfs/005-tema-1-test-resuelto.pdf'}
],
'2':[
 {type:'TEMARIO',title:'Apuntes · Temas 1 y 2',url:'pdfs/001-temas-1-2-apuntes.pdf'},
 {type:'TEST',title:'Test mixto · Temas 1 y 2',url:'pdfs/007-temas-1-2-test.pdf'},
 {type:'SOLUCIONES',title:'Test mixto resuelto · Temas 1 y 2',url:'pdfs/008-temas-1-2-test-resuelto.pdf'},
 {type:'TEST',title:'Test tipo examen · Tema 2',url:'pdfs/009-tema-2-test.pdf'},
 {type:'SOLUCIONES',title:'Test resuelto · Tema 2',url:'pdfs/010-tema-2-test-resuelto.pdf'}
],
'3':[
 {type:'TEMARIO',title:'Apuntes · Temas 3 y 4',url:'pdfs/011-temas-3-4-apuntes.pdf'},
 {type:'SOLUCIONES',title:'Ejercicios resueltos · Tema 3',url:'pdfs/012-tema-3-ejercicios-resueltos.pdf'},
 {type:'TEST',title:'Test tipo examen · Tema 3',url:'pdfs/013-tema-3-test.pdf'},
 {type:'SOLUCIONES',title:'Test resuelto · Tema 3',url:'pdfs/014-tema-3-test-resuelto.pdf'}
],
'4':[
 {type:'TEMARIO',title:'015 · Tema 4 · Apuntes',url:'pdfs/015_TEMA_4.pdf'},
 {type:'TEST',title:'016 · Tema 4 · Test tipo examen',url:'pdfs/016_TEMA_4_Test%20tipo%20examen.pdf'},
 {type:'TEST',title:'017 · Temas 1–4 · Test tipo examen',url:'pdfs/017_TEMA_1_y_2_y_3_y_4_Test%20tipo%20examen.pdf'},
 {type:'SOLUCIONES',title:'018 · Temas 1–4 · Test resuelto',url:'pdfs/018_TEMA_1_y_2_y_3_y_4_Test%20resuelto.pdf'},
 {type:'SOLUCIONES',title:'019 · Tema 4 · Test resuelto y explicado',url:'pdfs/019_TEMA_4_Test%20resuelto.pdf'}
],
'5':[],'6':[],'7':[],'8':[],'9':[],'10':[]
};

let role=localStorage.getItem('pere-role')||'teacher';
let view='home';
let state={progress:[],doubts:[],availability:[],sessions:[],tasks:[]};
const app=document.querySelector('#app');

async function api(action,body={}){
  const r=await fetch(API+"?key="+encodeURIComponent(KEY)+"&api="+action,{
    method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)
  });
  const data=await r.json();
  if(!r.ok||data.error) throw new Error(data.error||'Error');
  return data;
}

function themeOptions(includeGeneral=false,selected=''){
  return (includeGeneral?'<option '+(selected==='General'?'selected':'')+'>General</option>':'')+
    Object.keys(topics).map(n=>'<option value="Tema '+n+'" '+(selected==='Tema '+n?'selected':'')+'>Tema '+n+'</option>').join('');
}
function k(n,i){return 'Tema '+n+'|'+topics[n].items[i]}
function getStatus(n,i){return state.progress.find(x=>x.topic===k(n,i))?.status||'pending'}
function pct(n){
  if(!topics[n].items.length) return null;
  let s=0;
  topics[n].items.forEach((_,i)=>{
    const st=getStatus(n,i);
    if(st==='mastered')s+=1;
    else if(st==='review')s+=.5;
  });
  return Math.round(s/topics[n].items.length*100);
}
function globalPct(){
  const arr=Object.keys(topics).map(pct).filter(x=>x!==null);
  return arr.length?Math.round(arr.reduce((a,b)=>a+b,0)/arr.length):0;
}
async function setStatus(n,i,v){await api('progress',{topic:k(n,i),status:v});await load()}

function escapeHtml(s){return String(s||'').replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]))}
function isClassPlan(t){return /^\s*clase\s*\d+/i.test(String(t.title||''))}
const priorityWeight={high:0,normal:1,low:2};
function taskSort(a,b){
  const ad=a.due_date||'9999-12-31', bd=b.due_date||'9999-12-31';
  if(ad!==bd) return ad.localeCompare(bd);
  const pa=priorityWeight[a.priority]??1, pb=priorityWeight[b.priority]??1;
  if(pa!==pb) return pa-pb;
  return String(a.created_at||'').localeCompare(String(b.created_at||''));
}
function sortedPendingHomework(){return state.tasks.filter(t=>t.status!=='done'&&!isClassPlan(t)).sort(taskSort)}
function classPlans(){return state.tasks.filter(isClassPlan).sort(taskSort)}
function formatDate(dateStr,withWeekday=true){
  if(!dateStr)return 'Sin fecha';
  return new Date(dateStr+'T12:00:00').toLocaleDateString('es-ES',withWeekday?{weekday:'long',day:'numeric',month:'long'}:{day:'2-digit',month:'short'});
}
function sessionDateTime(s){return new Date(s.session_date+'T'+(s.start_time||'00:00')+':00')}
function nextSession(){
  const now=new Date();
  return state.sessions
    .filter(s=>['accepted','pending'].includes(s.status)&&sessionDateTime(s)>=now)
    .sort((a,b)=>sessionDateTime(a)-sessionDateTime(b))[0]||null;
}
function nextClassPlan(session){
  const plans=classPlans();
  if(!plans.length)return null;
  if(session){
    const exact=plans.find(t=>t.due_date===session.session_date);
    if(exact)return exact;
    const future=plans.find(t=>t.due_date&&t.due_date>=session.session_date);
    if(future)return future;
  }
  return plans.find(t=>t.status!=='done')||plans[0];
}
function homeworkForNextClass(session){
  const tasks=sortedPendingHomework();
  if(!session)return tasks.slice(0,4);
  return tasks.filter(t=>t.due_date&&t.due_date<=session.session_date).slice(0,5);
}

function matCard(m){
  let cls=m.type.toLowerCase().replace('á','a');
  const icon=m.type==='TEMARIO'?'▤':m.type==='TEST'?'◆':m.type==='PRÁCTICA'?'✎':'✓';
  return '<a class="material-card" href="'+m.url+'" target="_blank" rel="noopener">'+
    '<span class="material-icon">'+icon+'</span>'+
    '<div><span class="material-type '+cls+'">'+m.type+'</span><b>'+m.title+'</b><small>Abrir PDF ↗</small></div>'+
  '</a>';
}

function home(){
  const gp=globalPct();
  const pendingDoubts=state.doubts.filter(d=>!d.resolved).length;
  const homework=sortedPendingHomework();
  const session=nextSession();
  const plan=nextClassPlan(session);
  const beforeClass=homeworkForNextClass(session);
  const sessionStatus=session?(session.status==='accepted'?'Confirmada':'Pendiente de aceptar'):'';
  const whatWeDo=plan?.description||plan?.title||session?.focus||'Aún no hay plan definido.';
  const classBlock=session
    ? '<div class="next-class-date"><span class="eyebrow">Próxima clase · '+sessionStatus+'</span><h2>'+formatDate(session.session_date)+'</h2><div class="class-time">'+session.start_time+'–'+session.end_time+' · '+escapeHtml(session.focus||'Tutoría')+'</div></div>'
    : '<div class="next-class-date"><span class="eyebrow">Próxima clase</span><h2>Aún sin fecha</h2><p class="muted">Cuando Natalia proponga una tutoría aparecerá aquí.</p></div>';
  const todoBlock=beforeClass.length
    ? '<div class="home-checklist">'+beforeClass.map(t=>'<div class="home-task"><span class="mini-check"></span><div><b>'+escapeHtml(t.title)+'</b><small>'+escapeHtml(t.topic)+' · '+(t.due_date?formatDate(t.due_date,false):'Sin fecha')+'</small></div><span class="priority '+t.priority+'">'+({high:'Alta',normal:'Normal',low:'Baja'}[t.priority]||'Normal')+'</span></div>').join('')+'</div>'
    : '<div class="empty compact">No hay tareas con entrega antes de esta clase.</div>';
  return '<div class="hero"><div><span class="kicker">STUDY MODE // PERE</span><h2>Una misión cada vez.</h2><p>Lo importante al entrar: saber cuándo es la próxima clase, qué veremos y qué tiene que estar hecho antes.</p></div><div class="hero-stat"><small>PROGRESO GLOBAL</small><strong>'+gp+'%</strong><span>sincronizado</span></div></div>'+
  '<div class="grid">'+
    '<div class="card span8 next-class-card">'+classBlock+'<div class="class-plan"><span class="eyebrow">Qué haremos</span><p>'+escapeHtml(whatWeDo)+'</p>'+(role==='teacher'&&plan?'<button class="text-btn" onclick="editTask('+plan.id+')">Editar plan de clase</button>':'')+'</div><div class="class-homework"><span class="eyebrow">Tiene que llevar hecho</span>'+todoBlock+'</div></div>'+
    '<div class="card span4"><div class="eyebrow">Tareas pendientes</div><div class="big">'+homework.length+'</div><p class="muted">ordenadas por entrega y prioridad</p><button class="btn secondary" onclick="go(\'tasks\')">Ver tareas</button><div style="height:12px"></div><div class="eyebrow">Dudas pendientes</div><div class="big small-big">'+pendingDoubts+'</div><button class="btn secondary" onclick="go(\'doubts\')">Ver dudas</button></div>'+
    '<div class="card span12"><div class="eyebrow">Temas 1–10</div>'+Object.entries(topics).map(([n,t])=>{const p=pct(n);return '<div class="topic"><b>Tema '+n+'</b><span>'+t.name+'</span><span class="right pill">'+(p===null?'Próximamente':p+'%')+'</span></div>'}).join('')+'</div>'+
  '</div>';
}

function syllabus(){
  return '<div class="themes">'+Object.entries(topics).map(([n,t])=>{
    const p=pct(n);
    const head='<div class="theme-head" onclick="this.parentElement.classList.toggle(\'open\')"><div><div class="eyebrow">Tema '+n+'</div><b>'+t.name+'</b></div><span class="right pill">'+(p===null?'Próximamente':p+'%')+'</span></div>';
    if(!t.items.length){return '<div class="theme">'+head+'<div class="theme-body"><div class="coming-soon"><div class="coming-icon">＋</div><div><h3>Aún no hay contenido</h3><p class="muted">La pestaña ya está preparada. La iremos completando cuando lleguemos a este tema.</p></div></div></div></div>'}
    const body='<div class="theme-body"><div class="material-zone"><div class="zone-title"><div><span class="eyebrow">Material</span><h3>Estudiar y practicar</h3></div><span class="pill">'+materials[n].length+' PDFs</span></div><div class="material-grid">'+materials[n].map(matCard).join('')+'</div></div><div class="knowledge-title"><div><span class="eyebrow">Progreso</span><h3>Qué debería saber Pere</h3></div></div>'+t.items.map((x,i)=>{let s=getStatus(n,i);let dot=s==='mastered'?'green':s==='review'?'amber':'red';return '<div class="topic"><span class="dot '+dot+'"></span><div><b>'+x+'</b></div><select class="right status-select" onchange="setStatus(\''+n+'\','+i+',this.value)"><option value="pending" '+(s==='pending'?'selected':'')+'>⚪ Pendiente</option><option value="review" '+(s==='review'?'selected':'')+'>🟡 Tengo dudas</option><option value="mastered" '+(s==='mastered'?'selected':'')+'>🟢 Lo entiendo</option></select></div>'}).join('')+'</div>';
    return '<div class="theme">'+head+body+'</div>';
  }).join('')+'</div>';
}

function taskCard(t,plan=false){
  const due=t.due_date?formatDate(t.due_date,false):'Sin fecha';
  const pr={low:'Baja',normal:'Normal',high:'Alta'}[t.priority]||'Normal';
  return '<div class="task-card '+(t.status==='done'?'done':'')+' '+(plan?'class-plan-task':'')+'">'+
    '<div class="task-check">'+(plan?'★':t.status==='done'?'✓':'')+'</div>'+
    '<div class="task-main"><div class="task-top"><div><span class="eyebrow">'+(plan?'PLAN DE CLASE · ':'')+escapeHtml(t.topic)+'</span><h3>'+escapeHtml(t.title)+'</h3></div><span class="priority '+t.priority+'">'+pr+'</span></div>'+
      (t.description?'<p>'+escapeHtml(t.description)+'</p>':'')+
      '<div class="task-meta"><span>📅 '+due+'</span>'+(plan?'<span>Se mostrará en Inicio</span>':'<span>'+(t.status==='done'?'Completada':'Pendiente')+'</span>')+'</div>'+
    '</div>'+
    '<div class="task-actions">'+(role==='teacher'?'<button class="text-btn" onclick="editTask('+t.id+')">Editar</button>':'')+(!plan?'<button class="btn '+(t.status==='done'?'secondary':'')+'" onclick="taskStatus('+t.id+',\''+(t.status==='done'?'pending':'done')+'\')">'+(t.status==='done'?'Reabrir':'Hecha ✓')+'</button>':'')+'</div>'+
  '</div>';
}

function tasks(){
  const pending=sortedPendingHomework();
  const plans=classPlans();
  const done=state.tasks.filter(t=>t.status==='done'&&!isClassPlan(t)).sort((a,b)=>String(b.completed_at||'').localeCompare(String(a.completed_at||'')));
  const list='<div class="card span7"><div class="eyebrow">Tareas</div><h2>'+pending.length+' pendientes</h2><p class="muted sort-note">Primero la fecha más próxima; si coinciden, manda la prioridad.</p>'+
    (pending.length?pending.map(t=>taskCard(t,false)).join(''):'<div class="empty">No hay tareas pendientes.</div>')+
    (plans.length?'<h3 style="margin-top:24px">Planes de clase</h3><p class="muted">Las tareas llamadas «Clase 1, Clase 2…» se usan también para mostrar en Inicio qué se hará en la próxima tutoría.</p>'+plans.map(t=>taskCard(t,true)).join(''):'')+
    (done.length?'<h3 style="margin-top:24px">Completadas</h3>'+done.map(t=>taskCard(t,false)).join(''):'')+'</div>';
  const form=role==='teacher'
    ? '<div class="card span5"><div class="eyebrow">Nueva tarea</div><h2>Asignar a Pere</h2><input id="ttitle" placeholder="Ej. Hacer test Tema 2 / Clase 3"><select id="ttopic" class="status-select">'+themeOptions(true)+'</select><input id="tdue" type="date"><select id="tpriority" class="status-select"><option value="normal">Prioridad normal</option><option value="high">Prioridad alta</option><option value="low">Prioridad baja</option></select><textarea id="tdesc" rows="4" placeholder="Instrucciones breves... Si el título empieza por Clase 1, Clase 2... lo trataré como plan de clase."></textarea><button class="btn" onclick="addTask()">Añadir tarea</button></div>'
    : '<div class="card span5"><div class="eyebrow">Tu lista</div><h2>Haz una y sigue</h2><p class="muted">Las tareas ya están ordenadas para que lo más urgente salga primero.</p><div class="task-summary"><strong>'+pending.length+'</strong><span>pendientes</span></div></div>';
  return '<div class="grid">'+list+form+'</div>';
}

function doubts(){
  return '<div class="grid"><div class="card span7"><div class="eyebrow">Dudas</div><h2>'+(role==='teacher'?'Para revisar con Pere':'Mis dudas')+'</h2>'+(state.doubts.length?state.doubts.map(d=>'<div class="doubt"><b>'+escapeHtml(d.topic)+'</b><p>'+escapeHtml(d.message)+'</p><span class="pill">'+escapeHtml(d.category)+' · '+escapeHtml(d.role)+'</span>'+(role==='teacher'&&!d.resolved?'<div style="margin-top:8px"><button class="btn" onclick="resolveDoubt('+d.id+')">Marcar resuelta</button></div>':d.resolved?'<div class="sync">✓ resuelta</div>':'')+'</div>').join(''):'<div class="empty">Todavía no hay dudas.</div>')+'</div><div class="card span5"><div class="eyebrow">Nueva duda</div><h2>¿En qué tema?</h2><select id="dtopic" class="status-select">'+themeOptions(false)+'</select><select id="dcat" class="status-select"><option>No entiendo el concepto</option><option>No sé qué fórmula elegir</option><option>Entiendo la fórmula pero no la cuenta</option><option>Me sale otro resultado</option><option>No sé interpretar el resultado</option></select><textarea id="dmsg" rows="5" placeholder="Escribe aquí la duda concreta o el número del ejercicio..."></textarea><label class="file disabled">📷 <b>Adjuntar foto</b><small>lo activaremos después</small></label><br><button class="btn" onclick="addDoubt()">Guardar duda</button></div></div>';
}

function sessionCard(s){
  const statusLabel={pending:'Pendiente',accepted:'Aceptada',rejected:'Rechazada',done:'Realizada'}[s.status]||s.status;
  return '<div class="session-card"><div><span class="eyebrow">'+statusLabel+'</span><h3>'+formatDate(s.session_date)+'</h3><p>'+s.start_time+'–'+s.end_time+' · '+escapeHtml(s.focus||'Tutoría')+'</p></div><div class="session-actions">'+(role==='teacher'?'<button class="text-btn" onclick="editSession('+s.id+')">Editar</button>':'')+(role==='student'&&s.status==='pending'?'<button class="accept" onclick="sessionStatus('+s.id+',\'accepted\')">Aceptar</button><button class="reject" onclick="sessionStatus('+s.id+',\'rejected\')">Rechazar</button>':'')+'</div></div>';
}

function calendar(){
  const sessionList=state.sessions.length?state.sessions.map(sessionCard).join(''):'<div class="empty">No hay tutorías propuestas.</div>';
  return '<div class="grid"><div class="card span7"><div class="eyebrow">Disponibilidad</div><h2>Cuándo podéis los dos</h2>'+(state.availability.length?state.availability.map(a=>'<div class="topic"><b>'+escapeHtml(a.person)+'</b><span>'+escapeHtml(a.day)+' · '+a.start_time+'–'+a.end_time+'</span></div>').join(''):'<div class="empty">Añadid vuestra disponibilidad.</div>')+'<h3>Añadir hueco</h3><select id="aday" class="status-select"><option>Lunes</option><option>Martes</option><option>Miércoles</option><option>Jueves</option><option>Viernes</option><option>Sábado</option><option>Domingo</option></select><input id="astart" type="time"><input id="aend" type="time"><button class="btn" onclick="addAvail()">Añadir</button></div><div class="card span5">'+(role==='teacher'?'<div class="eyebrow">Proponer tutoría</div><h2>Fecha + tema</h2><input id="sdate" type="date"><input id="sstart" type="time"><input id="send" type="time"><select id="sfocus" class="status-select">'+themeOptions(false)+'</select><button class="btn" onclick="addSession()">Proponer</button>':'<div class="eyebrow">Tutorías</div><h2>Acepta o rechaza</h2>')+'<div style="margin-top:18px">'+sessionList+'</div></div></div>';
}

function openModal(title,body){
  closeModal();
  document.body.insertAdjacentHTML('beforeend','<div id="modal" class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="modal-card"><div class="modal-head"><div><span class="eyebrow">Editar</span><h2>'+escapeHtml(title)+'</h2></div><button class="modal-close" onclick="closeModal()">×</button></div>'+body+'</div></div>');
}
function closeModal(){document.querySelector('#modal')?.remove()}
function editTask(id){
  const t=state.tasks.find(x=>x.id===id); if(!t)return;
  openModal('Tarea','<input id="etitle" value="'+escapeHtml(t.title)+'"><select id="etopic" class="status-select">'+themeOptions(true,t.topic)+'</select><input id="edue" type="date" value="'+(t.due_date||'')+'"><select id="epriority" class="status-select"><option value="high" '+(t.priority==='high'?'selected':'')+'>Prioridad alta</option><option value="normal" '+(t.priority==='normal'?'selected':'')+'>Prioridad normal</option><option value="low" '+(t.priority==='low'?'selected':'')+'>Prioridad baja</option></select><textarea id="edesc" rows="5">'+escapeHtml(t.description||'')+'</textarea><div class="modal-actions"><button class="btn secondary" onclick="closeModal()">Cancelar</button><button class="btn" onclick="saveTask('+id+')">Guardar cambios</button></div>');
}
async function saveTask(id){
  const title=document.querySelector('#etitle').value.trim(); if(!title)return;
  await api('task_update',{id,title,topic:document.querySelector('#etopic').value,due_date:document.querySelector('#edue').value||null,priority:document.querySelector('#epriority').value,description:document.querySelector('#edesc').value.trim()});
  closeModal(); await load();
}
function editSession(id){
  const s=state.sessions.find(x=>x.id===id); if(!s)return;
  openModal('Tutoría','<input id="esdate" type="date" value="'+s.session_date+'"><input id="esstart" type="time" value="'+s.start_time+'"><input id="esend" type="time" value="'+s.end_time+'"><select id="esfocus" class="status-select">'+themeOptions(false,s.focus)+'</select><p class="muted">El estado actual ('+escapeHtml(s.status)+') se mantiene. Si ya estaba aceptada, seguirá aceptada.</p><div class="modal-actions"><button class="btn secondary" onclick="closeModal()">Cancelar</button><button class="btn" onclick="saveSession('+id+')">Guardar cambios</button></div>');
}
async function saveSession(id){
  const d=document.querySelector('#esdate').value,a=document.querySelector('#esstart').value,e=document.querySelector('#esend').value; if(!d||!a||!e)return;
  await api('session_update',{id,session_date:d,start_time:a,end_time:e,focus:document.querySelector('#esfocus').value});
  closeModal(); await load();
}

function go(v){view=v;document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.view===v));render()}
function render(){document.querySelector('#title').textContent=role==='teacher'?'Buenos días, Natalia':'Hola, Pere';document.querySelector('#subtitle').textContent=role==='teacher'?'Lo importante, sin ruido.':'Mira qué toca y sigue.';app.innerHTML=view==='home'?home():view==='syllabus'?syllabus():view==='tasks'?tasks():view==='doubts'?doubts():calendar()}

async function addTask(){const title=document.querySelector('#ttitle').value.trim();if(!title)return;await api('task_create',{title,topic:document.querySelector('#ttopic').value,due_date:document.querySelector('#tdue').value||null,priority:document.querySelector('#tpriority').value,description:document.querySelector('#tdesc').value.trim()});await load()}
async function taskStatus(id,status){await api('task_status',{id,status});await load()}
async function addDoubt(){const message=document.querySelector('#dmsg').value.trim();if(!message)return;await api('doubt',{topic:document.querySelector('#dtopic').value,category:document.querySelector('#dcat').value,message,role:role==='teacher'?'Natalia':'Pere'});await load()}
async function resolveDoubt(id){await api('resolve',{id});await load()}
async function addAvail(){const a=document.querySelector('#astart').value,e=document.querySelector('#aend').value;if(!a||!e)return;await api('availability',{person:role==='teacher'?'Natalia':'Pere',day:document.querySelector('#aday').value,start_time:a,end_time:e});await load()}
async function addSession(){const d=document.querySelector('#sdate').value,a=document.querySelector('#sstart').value,e=document.querySelector('#send').value;if(!d||!a||!e)return;await api('session',{session_date:d,start_time:a,end_time:e,focus:document.querySelector('#sfocus').value});await load()}
async function sessionStatus(id,status){await api('session_status',{id,status});await load()}
async function load(){state=await api('state');state.tasks=state.tasks||[];state.sessions=state.sessions||[];render()}

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));
document.querySelector('#role').onclick=e=>{role=role==='teacher'?'student':'teacher';localStorage.setItem('pere-role',role);e.target.textContent=role==='teacher'?'Ver como Pere':'Ver como Natalia';render()};
document.querySelector('#role').textContent=role==='teacher'?'Ver como Pere':'Ver como Natalia';
load();
