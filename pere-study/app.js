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
'1':[{type:'TEMARIO',title:'Tema 1 y 2 · Apuntes'},{type:'PRÁCTICA',title:'Tema 1 · Ejercicios de dudas'},{type:'SOLUCIONES',title:'Tema 1 · Ejercicios resueltos'},{type:'TEST',title:'Tema 1 · Test tipo examen'},{type:'SOLUCIONES',title:'Tema 1 · Test resuelto'}],
'2':[{type:'TEMARIO',title:'Tema 1 y 2 · Apuntes'},{type:'TEST',title:'Temas 1 y 2 · Test mixto'},{type:'SOLUCIONES',title:'Temas 1 y 2 · Test mixto resuelto'},{type:'TEST',title:'Tema 2 · Test tipo examen'},{type:'SOLUCIONES',title:'Tema 2 · Test resuelto'}],
'3':[{type:'TEMARIO',title:'Tema 3 y 4 · Apuntes'},{type:'SOLUCIONES',title:'Tema 3 · Ejercicios resueltos'},{type:'TEST',title:'Tema 3 · Test tipo examen'},{type:'SOLUCIONES',title:'Tema 3 · Test resuelto'}],
'4':[{type:'TEMARIO',title:'Tema 3 y 4 · Apuntes'}],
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
  return r.json();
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

function matCard(m){
  let cls=m.type.toLowerCase().replace('á','a');
  return '<div class="material-card disabled"><span class="material-icon">'+(m.type==='TEMARIO'?'▤':m.type==='TEST'?'◆':m.type==='PRÁCTICA'?'✎':'✓')+'</span><div><span class="material-type '+cls+'">'+m.type+'</span><b>'+m.title+'</b><small>PDF · conexión pendiente</small></div></div>';
}

function home(){
  const gp=globalPct();
  const pendingDoubts=state.doubts.filter(d=>!d.resolved).length;
  const pendingTasks=state.tasks.filter(t=>t.status!=='done').length;
  return '<div class="hero"><div><span class="kicker">STUDY MODE // PERE</span><h2>Una misión cada vez.</h2><p>Estudia, marca lo que se atasca y llega a la tutoría sabiendo exactamente qué preguntar.</p></div><div class="hero-stat"><small>PROGRESO GLOBAL</small><strong>'+gp+'%</strong><span>sincronizado</span></div></div>'+
  '<div class="grid">'+
    '<div class="card span3"><div class="eyebrow">Progreso general</div><div class="big">'+gp+'%</div><p class="muted">Temas con contenido</p><div class="progress"><i style="width:'+gp+'%"></i></div></div>'+
    '<div class="card span3"><div class="eyebrow">Tareas pendientes</div><div class="big">'+pendingTasks+'</div><p class="muted">encargos de Natalia</p><button class="btn" onclick="go(\'tasks\')">Ver tareas</button></div>'+
    '<div class="card span3"><div class="eyebrow">Tutorías</div><div class="big">'+state.sessions.length+'</div><p class="muted">propuestas/confirmadas</p><button class="btn secondary" onclick="go(\'calendar\')">Ver calendario</button></div>'+
    '<div class="card span3"><div class="eyebrow">Dudas pendientes</div><div class="big">'+pendingDoubts+'</div><p class="muted">compartidas</p><button class="btn secondary" onclick="go(\'doubts\')">Revisar dudas</button></div>'+
    '<div class="card span12"><div class="eyebrow">Mapa de aprendizaje · Temas 1–10</div>'+
      Object.entries(topics).map(([n,t])=>{
        const p=pct(n);
        return '<div class="topic"><b>Tema '+n+'</b><span>'+t.name+'</span><span class="right pill">'+(p===null?'Pendiente':p+'%')+'</span></div>';
      }).join('')+
    '</div>'+
  '</div>';
}

function syllabus(){
  return '<div class="themes">'+Object.entries(topics).map(([n,t])=>{
    const p=pct(n);
    const head='<div class="theme-head" onclick="this.parentElement.classList.toggle(\'open\')"><div><div class="eyebrow">Tema '+n+'</div><b>'+t.name+'</b></div><span class="right pill">'+(p===null?'Contenido pendiente':p+'%')+'</span></div>';
    if(!t.items.length){
      return '<div class="theme">'+head+'<div class="theme-body"><div class="coming-soon"><div class="coming-icon">＋</div><div><span class="eyebrow">Preparado para crecer</span><h3>Aún no hay material cargado</h3><p class="muted">La pestaña ya está creada. Cuando preparemos este tema añadiremos aquí conocimientos, PDFs, ejercicios y progreso.</p></div></div></div></div>';
    }
    const body='<div class="theme-body"><div class="material-zone"><div class="zone-title"><div><span class="eyebrow">Material del tema</span><h3>PDFs para estudiar y practicar</h3></div><span class="pill">'+materials[n].length+' archivos</span></div><div class="material-grid">'+materials[n].map(matCard).join('')+'</div></div><div class="knowledge-title"><span class="eyebrow">Checklist de conocimientos</span><h3>¿Qué debería saber Pere?</h3></div>'+
      t.items.map((x,i)=>{
        let s=getStatus(n,i);
        let dot=s==='mastered'?'green':s==='review'?'amber':'red';
        return '<div class="topic"><span class="dot '+dot+'"></span><div><b>'+x+'</b><small class="muted"><br>Teoría · ejercicios relacionados</small></div><select class="right status-select" onchange="setStatus(\''+n+'\','+i+',this.value)"><option value="pending" '+(s==='pending'?'selected':'')+'>⚪ Pendiente</option><option value="review" '+(s==='review'?'selected':'')+'>🟡 Tengo dudas</option><option value="mastered" '+(s==='mastered'?'selected':'')+'>🟢 Lo entiendo</option></select></div>';
      }).join('')+
    '</div>';
    return '<div class="theme '+(n==='2'?'open':'')+'">'+head+body+'</div>';
  }).join('')+'</div>';
}

function taskCard(t){
  const due=t.due_date?new Date(t.due_date+'T12:00:00').toLocaleDateString('es-ES',{day:'2-digit',month:'short'}):'Sin fecha';
  const pr={low:'Baja',normal:'Normal',high:'Alta'}[t.priority]||'Normal';
  return '<div class="task-card '+(t.status==='done'?'done':'')+'">'+
    '<div class="task-check">'+(t.status==='done'?'✓':'')+'</div>'+
    '<div class="task-main"><div class="task-top"><div><span class="eyebrow">'+escapeHtml(t.topic)+'</span><h3>'+escapeHtml(t.title)+'</h3></div><span class="priority '+t.priority+'">'+pr+'</span></div>'+
      (t.description?'<p>'+escapeHtml(t.description)+'</p>':'')+
      '<div class="task-meta"><span>📅 '+due+'</span><span>'+(t.status==='done'?'Completada':'Pendiente')+'</span></div>'+
    '</div>'+
    '<button class="btn '+(t.status==='done'?'secondary':'')+'" onclick="taskStatus('+t.id+',\''+(t.status==='done'?'pending':'done')+'\')">'+(t.status==='done'?'Reabrir':'Marcar hecha')+'</button>'+
  '</div>';
}

function tasks(){
  const pending=state.tasks.filter(t=>t.status!=='done');
  const done=state.tasks.filter(t=>t.status==='done');
  const list='<div class="card span7"><div class="eyebrow">Panel de tareas</div><h2>'+pending.length+' pendientes</h2>'+
    (pending.length?pending.map(taskCard).join(''):'<div class="empty">No hay tareas pendientes. Bastante bien, Pere.</div>')+
    (done.length?'<h3 style="margin-top:24px">Completadas</h3>'+done.map(taskCard).join(''):'')+
  '</div>';
  const form=role==='teacher'
    ? '<div class="card span5"><div class="eyebrow">Nueva tarea</div><h2>Asignar a Pere</h2><input id="ttitle" placeholder="Ej. Hacer test Tema 2"><select id="ttopic" class="status-select"><option>General</option>'+Object.keys(topics).map(n=>'<option>Tema '+n+' · '+topics[n].name+'</option>').join('')+'</select><input id="tdue" type="date"><select id="tpriority" class="status-select"><option value="normal">Prioridad normal</option><option value="high">Prioridad alta</option><option value="low">Prioridad baja</option></select><textarea id="tdesc" rows="5" placeholder="Instrucciones: ejercicios, páginas, qué revisar..."></textarea><button class="btn" onclick="addTask()">Añadir tarea</button><p class="muted">Pere la verá en cuanto abra la web.</p></div>'
    : '<div class="card span5"><div class="eyebrow">Tu misión</div><h2>Qué toca ahora</h2><p class="muted">Aquí aparecen las tareas que Natalia te vaya dejando. Cuando termines una, márcala como hecha.</p><div class="task-summary"><strong>'+pending.length+'</strong><span>pendientes</span></div></div>';
  return '<div class="grid">'+list+form+'</div>';
}

function doubts(){
  return '<div class="grid"><div class="card span7"><div class="eyebrow">Dudas</div><h2>'+(role==='teacher'?'Pendientes de Pere':'Mis dudas')+'</h2>'+
    (state.doubts.length?state.doubts.map(d=>'<div class="doubt"><b>'+d.topic+'</b><p>'+escapeHtml(d.message)+'</p><span class="pill">'+d.category+' · '+d.role+'</span>'+(role==='teacher'&&!d.resolved?'<div style="margin-top:8px"><button class="btn" onclick="resolveDoubt('+d.id+')">Marcar resuelta</button></div>':d.resolved?'<div class="sync">✓ resuelta</div>':'')+'</div>').join(''):'<div class="empty">Todavía no hay dudas.</div>')+
    '</div><div class="card span5"><div class="eyebrow">Nueva duda</div><h2>Guárdala para la tutoría</h2><select id="dtopic" class="status-select">'+
    Object.entries(topics).flatMap(([n,t])=>t.items.length?t.items.map(x=>'<option>Tema '+n+' · '+x+'</option>'):['<option>Tema '+n+' · General</option>']).join('')+
    '</select><select id="dcat" class="status-select"><option>No entiendo el concepto</option><option>No sé qué fórmula elegir</option><option>Entiendo la fórmula pero no la cuenta</option><option>Me sale otro resultado</option><option>No sé interpretar el resultado</option></select><textarea id="dmsg" rows="5" placeholder="¿Qué es exactamente lo que no entiendes?"></textarea><label class="file disabled">📷 <b>Adjuntar foto del ejercicio</b><small>se activará en la siguiente actualización</small></label><br><button class="btn" onclick="addDoubt()">Guardar duda</button></div></div>';
}

function calendar(){
  return '<div class="grid"><div class="card span7"><div class="eyebrow">Disponibilidad compartida</div><h2>Huecos añadidos</h2>'+
    (state.availability.length?state.availability.map(a=>'<div class="topic"><b>'+a.person+'</b><span>'+a.day+' · '+a.start_time+'–'+a.end_time+'</span></div>').join(''):'<div class="empty">Añadid vuestra disponibilidad.</div>')+
    '<h3>Añadir disponibilidad</h3><select id="aday" class="status-select"><option>Lunes</option><option>Martes</option><option>Miércoles</option><option>Jueves</option><option>Viernes</option><option>Sábado</option><option>Domingo</option></select><input id="astart" type="time"><input id="aend" type="time"><button class="btn" onclick="addAvail()">Añadir hueco</button></div>'+
    '<div class="card span5">'+
      (role==='teacher'?'<div class="eyebrow">Nueva propuesta</div><h2>Proponer clase</h2><input id="sdate" type="date"><input id="sstart" type="time"><input id="send" type="time"><input id="sfocus" placeholder="Ej. Tema 2 · Percentiles"><button class="btn" onclick="addSession()">Proponer clase</button>':'<div class="eyebrow">Propuestas</div><h2>Responde a Natalia</h2>')+
      '<div style="margin-top:18px">'+(state.sessions.length?state.sessions.map(s=>'<div class="doubt"><b>'+s.session_date+' · '+s.start_time+'–'+s.end_time+'</b><p>'+escapeHtml(s.focus||'Tutoría')+'</p><span class="pill">'+s.status+'</span>'+(role==='student'&&s.status==='pending'?'<div class="actions"><button class="accept" onclick="sessionStatus('+s.id+',\'accepted\')">Aceptar</button><button class="reject" onclick="sessionStatus('+s.id+',\'rejected\')">Rechazar</button></div>':'')+'</div>').join(''):'<div class="empty">No hay tutorías propuestas.</div>')+'</div>'+
    '</div></div>';
}

function escapeHtml(s){return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function go(v){view=v;document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.view===v));render()}
function render(){
  document.querySelector('#title').textContent=role==='teacher'?'Buenos días, Natalia':'Hola, Pere';
  document.querySelector('#subtitle').textContent=role==='teacher'?'Así va Pere esta semana.':'Continúa donde lo dejaste.';
  app.innerHTML=view==='home'?home():view==='syllabus'?syllabus():view==='tasks'?tasks():view==='doubts'?doubts():calendar();
}

async function addTask(){
  const title=document.querySelector('#ttitle').value.trim();
  if(!title)return;
  await api('task_create',{
    title,
    topic:document.querySelector('#ttopic').value,
    due_date:document.querySelector('#tdue').value||null,
    priority:document.querySelector('#tpriority').value,
    description:document.querySelector('#tdesc').value.trim()
  });
  await load();
}
async function taskStatus(id,status){await api('task_status',{id,status});await load()}
async function addDoubt(){const message=document.querySelector('#dmsg').value.trim();if(!message)return;await api('doubt',{topic:document.querySelector('#dtopic').value,category:document.querySelector('#dcat').value,message,role:role==='teacher'?'Natalia':'Pere'});await load()}
async function resolveDoubt(id){await api('resolve',{id});await load()}
async function addAvail(){const a=document.querySelector('#astart').value,e=document.querySelector('#aend').value;if(!a||!e)return;await api('availability',{person:role==='teacher'?'Natalia':'Pere',day:document.querySelector('#aday').value,start_time:a,end_time:e});await load()}
async function addSession(){const d=document.querySelector('#sdate').value,a=document.querySelector('#sstart').value,e=document.querySelector('#send').value;if(!d||!a||!e)return;await api('session',{session_date:d,start_time:a,end_time:e,focus:document.querySelector('#sfocus').value});await load()}
async function sessionStatus(id,status){await api('session_status',{id,status});await load()}
async function load(){state=await api('state');state.tasks=state.tasks||[];render()}

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));
document.querySelector('#role').onclick=e=>{
  role=role==='teacher'?'student':'teacher';
  localStorage.setItem('pere-role',role);
  e.target.textContent=role==='teacher'?'Ver como Pere':'Ver como Natalia';
  render();
};
document.querySelector('#role').textContent=role==='teacher'?'Ver como Pere':'Ver como Natalia';
load();