const API="https://ishrgypkeypnmmjzngdo.supabase.co/functions/v1/pere-study";
const qs=new URLSearchParams(location.search);
const hs=new URLSearchParams(location.hash.replace(/^#/,""));
const incomingAccess=qs.get("access")||hs.get("access")||"";
const studentRoute=/\/pere(?:\.html|\/|$)/.test(location.pathname);
const storageKey=studentRoute?"pere-study-student":"pere-study-teacher";
let savedAccess="";
try {
  const legacy=localStorage.getItem("pere-study-access")||"";
  savedAccess=localStorage.getItem(storageKey)||((studentRoute?legacy.startsWith("ps_"):legacy.startsWith("pt_"))?legacy:"");
}catch(e){}
let ACCESS=incomingAccess||savedAccess||"";
if(incomingAccess){try{history.replaceState({},"",location.pathname)}catch(e){}}

const topics={
'1':{name:'Conceptos básicos y organización de datos',items:['Para qué sirve la estadística','Método científico','Descriptiva vs. inferencial','Población y muestra','Parámetro y estadístico','Variables cualitativas y cuantitativas','Nominal y ordinal / cuasicuantitativa','Discreta y continua','Escalas: nominal, ordinal, intervalo y razón','Frecuencia absoluta','Frecuencia relativa y porcentaje','Frecuencia acumulada','Intervalos','Límites aparentes y exactos','Punto medio y amplitud','Barras, sectores e histograma','Centro, variabilidad y forma']},
'2':{name:'Tendencia central y posición',items:['Media','Media con tabla de frecuencias','Media con datos agrupados','Propiedades de la media','Mediana','Mediana con datos agrupados','Moda','Unimodal, bimodal y multimodal','Elegir media, mediana o moda','Efecto de valores extremos','Percentiles','Percentiles con datos agrupados','Cuartiles','Deciles','Md = P50 = Q2 = D5','Interpretación de posición']},
'3':{name:'Variabilidad y forma',items:['Concepto de variabilidad','Rango','Varianza','Cuasivarianza','Desviación típica','Coeficiente de variación','Amplitud intercuartil','Valores atípicos','Regla 1,5 × AIQ','Diagrama de caja / boxplot','Asimetría','Asimetría de Pearson','Asimetría de Fisher','Curtosis','Meso, lepto y platicúrtica','Puntuación diferencial','Puntuación típica Z','Comparación de puntuaciones Z']},
'4':{name:'Relación entre variables I',items:['Dos variables cualitativas','Tabla de contingencia','Frecuencias conjuntas y marginales','Barras conjuntas','Independencia','Frecuencias esperadas','Chi-cuadrado','Coeficiente de contingencia C','V de Cramer','Coeficiente phi','Relación entre variables ordinales','Rangos','Spearman','Interpretación de la asociación']},
'5':{name:'Relación entre variables II',items:['Diagrama de dispersión','Relación directa, inversa y no lineal','Covarianza','Coeficiente de Pearson','Interpretación de r','Correlación y causalidad','Elección del coeficiente','Biserial puntual','Regresión lineal simple','Variable predictora y criterio','Pendiente b','Origen a','Pronóstico Y’','Residuo o error','Mínimos cuadrados','Varianza error','Coeficiente de determinación R²','Regresión múltiple']},
'6':{name:'Nociones básicas de probabilidad',items:['Experimento aleatorio','Espacio muestral','Sucesos simples y compuestos','Sucesos seguro, posible e imposible','Unión de sucesos','Intersección de sucesos','Suceso complementario','Definición clásica de probabilidad','Definición estadística de probabilidad','Definición axiomática','Teorema de la suma','Probabilidad condicionada','Independencia de sucesos','Teorema del producto','Extracciones con y sin reposición','Partición del espacio muestral','Teorema de la probabilidad total','Teorema de Bayes','Prevalencia e incidencia','Factores de riesgo','Sensibilidad','Especificidad','Valor predictivo positivo','Valor predictivo negativo']},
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
 {type:'TEST',title:'Test tipo examen · Tema 1',url:'pdfs/004-tema-1-test.pdf',testId:'tema1-22'},
 {type:'SOLUCIONES',title:'Test resuelto · Tema 1',url:'pdfs/005-tema-1-test-resuelto.pdf'}
],
'2':[
 {type:'TEMARIO',title:'Apuntes · Temas 1 y 2',url:'pdfs/001-temas-1-2-apuntes.pdf'},
 {type:'TEST',title:'Test mixto · Temas 1 y 2',url:'pdfs/007-temas-1-2-test.pdf',testId:'temas1-2-22'},
 {type:'SOLUCIONES',title:'Test mixto resuelto · Temas 1 y 2',url:'pdfs/008-temas-1-2-test-resuelto.pdf'},
 {type:'TEST',title:'Test tipo examen · Tema 2',url:'pdfs/009-tema-2-test.pdf',testId:'tema2-22'},
 {type:'SOLUCIONES',title:'Test resuelto · Tema 2',url:'pdfs/010-tema-2-test-resuelto.pdf'}
],
'3':[
 {type:'TEMARIO',title:'Apuntes · Temas 3 y 4',url:'pdfs/011-temas-3-4-apuntes.pdf'},
 {type:'SOLUCIONES',title:'Ejercicios resueltos · Tema 3',url:'pdfs/012-tema-3-ejercicios-resueltos.pdf'},
 {type:'TEST',title:'Test tipo examen · Tema 3',url:'pdfs/013-tema-3-test.pdf',testId:'tema3-22'},
 {type:'SOLUCIONES',title:'Test resuelto · Tema 3',url:'pdfs/014-tema-3-test-resuelto.pdf'}
],
'4':[
 {type:'TEMARIO',title:'015 · Tema 4 · Apuntes',url:'pdfs/015_TEMA_4.pdf'},
 {type:'TEST',title:'016 · Tema 4 · Test tipo examen',url:'pdfs/016_TEMA_4_Test%20tipo%20examen.pdf',testId:'tema4-20'},
 {type:'TEST',title:'017 · Temas 1–4 · Test tipo examen',url:'pdfs/017_TEMA_1_y_2_y_3_y_4_Test%20tipo%20examen.pdf',testId:'temas1-4-ponderado'},
 {type:'SOLUCIONES',title:'018 · Temas 1–4 · Test resuelto',url:'pdfs/018_TEMA_1_y_2_y_3_y_4_Test%20resuelto.pdf'},
 {type:'SOLUCIONES',title:'019 · Tema 4 · Test resuelto y explicado',url:'pdfs/019_TEMA_4_Test%20resuelto.pdf'}
],
'5':[
 {type:'TEMARIO',title:'020 · Tema 5 · Apuntes',url:'pdfs/020_TEMA_5.pdf'},
 {type:'TEST',title:'021 · Tema 5 · Test tipo examen',url:'pdfs/021_TEMA_5_Test%20tipo%20examen.pdf',testId:'tema5-20'},
 {type:'SOLUCIONES',title:'022 · Tema 5 · Test resuelto y explicado',url:'pdfs/022_TEMA_5_Test%20resuelto.pdf'}
],
'6':[
 {type:'TEMARIO',title:'023 · Tema 6 · Apuntes',url:'pdfs/023_TEMA_6.pdf'},
 {type:'TEST',title:'024 · Tema 6 · Test tipo examen',url:'pdfs/024_TEMA_6_Test%20tipo%20examen.pdf',testId:'tema6-20'},
 {type:'SOLUCIONES',title:'025 · Tema 6 · Test resuelto y explicado',url:'pdfs/025_TEMA_6_Test%20resuelto.pdf'}
],'7':[],'8':[],'9':[],'10':[]
};

let role='student',previewStudent=false,view='home';
let state={progress:[],doubts:[],availability:[],sessions:[],tasks:[],tests:[],attempts:[]};
let activeTest=null,testAnswers={},reviewData=null,lastSubmit=null,activitySessions=[];
let activityId=null,activityTimer=null,activityPaused=false;
const app=document.querySelector('#app');

async function api(action,body={}){
  const r=await fetch(API+"?api="+encodeURIComponent(action),{
    method:"POST",headers:{"content-type":"application/json","x-pere-access":ACCESS},body:JSON.stringify(body)
  });
  const data=await r.json().catch(()=>({error:"Respuesta inválida"}));
  if(!r.ok||data.error){const err=new Error(data.error||"Error");err.status=r.status;throw err;}
  return data;
}

function uiRole(){return role==='teacher'&&previewStudent?'student':role}
function escapeHtml(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function richText(s){
  const raw=String(s??'').trim();
  if(!raw)return '';
  const blocks=raw.split(/\n\s*\n/).filter(Boolean);
  return '<div class="rich-text">'+blocks.map(block=>{
    const line=block.trim();
    const m=line.match(/^(\d{1,2}:\s*\d{1,2})\s*[–-]\s*(\d{1,2}:\s*\d{1,2})\s*(?:·)?\s*(.+)$/s);
    if(m){
      const isBreak=/descanso|pausa|café|cafe/i.test(m[3]);
      return '<div class="plan-step '+(isBreak?'break':'')+'"><div class="plan-time">'+escapeHtml(m[1].replace(/\s/g,''))+'–'+escapeHtml(m[2].replace(/\s/g,''))+'</div><div class="plan-copy">'+escapeHtml(m[3]).replace(/\n/g,'<br>')+'</div></div>';
    }
    return '<p>'+escapeHtml(line).replace(/\n/g,'<br>')+'</p>';
  }).join('')+'</div>';
}
function themeOptions(includeGeneral=false,selected=''){
  return (includeGeneral?'<option '+(selected==='General'?'selected':'')+'>General</option>':'')+
    Object.keys(topics).map(n=>'<option value="Tema '+n+'" '+(selected==='Tema '+n?'selected':'')+'>Tema '+n+'</option>').join('');
}
function k(n,i){return 'Tema '+n+'|'+topics[n].items[i]}
function getStatus(n,i){return state.progress.find(x=>x.topic===k(n,i))?.status||'pending'}
function pct(n){
  if(!topics[n].items.length)return null;
  let s=0;topics[n].items.forEach((_,i)=>{const st=getStatus(n,i);if(st==='mastered')s+=1;else if(st==='review')s+=.5});
  return Math.round(s/topics[n].items.length*100);
}
function globalPct(){const arr=Object.keys(topics).map(pct).filter(x=>x!==null);return arr.length?Math.round(arr.reduce((a,b)=>a+b,0)/arr.length):0}
async function setStatus(n,i,v){await api('progress',{topic:k(n,i),status:v});await load()}
function isClassPlan(t){return /^\s*clase\s*\d+/i.test(String(t.title||''))}
const priorityWeight={high:0,normal:1,low:2};
function taskSort(a,b){const ad=a.due_date||'9999-12-31',bd=b.due_date||'9999-12-31';if(ad!==bd)return ad.localeCompare(bd);const pa=priorityWeight[a.priority]??1,pb=priorityWeight[b.priority]??1;if(pa!==pb)return pa-pb;return String(a.created_at||'').localeCompare(String(b.created_at||''))}
function sortedPendingHomework(){return state.tasks.filter(t=>t.status!=='done'&&!isClassPlan(t)).sort(taskSort)}
function classPlans(){return state.tasks.filter(isClassPlan).sort(taskSort)}
function formatDate(s,weekday=true){if(!s)return'Sin fecha';return new Date(s+'T12:00:00').toLocaleDateString('es-ES',weekday?{weekday:'long',day:'numeric',month:'long'}:{day:'2-digit',month:'short'})}
function formatDateTime(s){if(!s)return'—';return new Date(s).toLocaleString('es-ES',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
function sessionDateTime(s){return new Date(s.session_date+'T'+String(s.start_time||'00:00').slice(0,5)+':00')}
function nextSession(){const now=new Date();return state.sessions.filter(s=>['accepted','pending'].includes(s.status)&&sessionDateTime(s)>=now).sort((a,b)=>sessionDateTime(a)-sessionDateTime(b))[0]||null}
function homeworkForNextClass(session){const tasks=sortedPendingHomework();if(!session)return tasks.slice(0,4);return tasks.filter(t=>t.due_date&&t.due_date<=session.session_date).slice(0,5)}

function materialCard(m){
  const icon=m.type==='TEMARIO'?'▤':m.type==='TEST'?'◆':m.type==='PRÁCTICA'?'✎':'✓';
  const action=m.testId
    ? (uiRole()==='student'
      ? '<button class="mini-action" onclick="event.preventDefault();startTest(\''+m.testId+'\')">Hacer en plataforma</button>'
      : '<button class="mini-action" onclick="event.preventDefault();startTest(\''+m.testId+'\')">Abrir test</button>')
    : '';
  return '<div class="material-card"><span class="material-icon">'+icon+'</span><div class="material-copy"><span class="material-type '+m.type.toLowerCase()+'">'+m.type+'</span><b>'+m.title+'</b><small><a href="'+m.url+'" target="_blank" rel="noopener">Abrir PDF ↗</a></small></div>'+action+'</div>';
}

function home(){
  const gp=globalPct(),pendingDoubts=state.doubts.filter(d=>!d.resolved).length,homework=sortedPendingHomework();
  const session=nextSession(),before=homework;
  const classBlock=session?'<div class="next-class-date"><span class="eyebrow">Próxima clase · '+(session.status==='accepted'?'Confirmada':'Pendiente')+'</span><h2>'+formatDate(session.session_date)+'</h2><div class="class-time">'+session.start_time+'–'+session.end_time+' · '+escapeHtml(session.focus||'Tutoría')+'</div></div>':'<div class="next-class-date"><span class="eyebrow">Próxima clase</span><h2>Aún sin fecha</h2><p class="muted">Cuando Natalia proponga una tutoría aparecerá aquí.</p></div>';
  const todo=before.length?'<div class="home-checklist">'+before.map(t=>'<div class="home-task pending-orange"><button type="button" class="mini-check task-check-button" data-task-id="'+t.id+'" aria-label="Marcar tarea como hecha" title="Marcar como hecha" onclick="taskStatus('+t.id+',\'done\')"></button><div><b>'+escapeHtml(t.title)+'</b><small>'+escapeHtml(t.topic)+' · '+(t.due_date?formatDate(t.due_date,false):'Sin fecha')+'</small></div><span class="priority '+t.priority+'">'+({high:'Alta',normal:'Normal',low:'Baja'}[t.priority]||'Normal')+'</span></div>').join('')+'</div>':'<div class="empty compact">No hay tareas pendientes.</div>';
  const last=state.attempts.find(a=>a.submitted_at);
  return '<div class="hero"><div><span class="kicker">STUDY MODE // PERE</span><h2>Una misión cada vez.</h2><p>Próxima clase, qué toca y qué hay que llevar hecho.</p></div><div class="hero-stat"><small>PROGRESO GLOBAL</small><strong>'+gp+'%</strong><span>sincronizado</span></div></div><div class="grid">'+
  '<div class="card span8 next-class-card">'+classBlock+'<div class="class-plan"><span class="eyebrow">Qué haremos</span>'+richText(session?.plan_text||session?.focus||'Aún no hay plan definido.')+(uiRole()==='teacher'&&session?'<button type="button" class="text-btn" onclick="editSession('+session.id+')">Editar clase</button>':'')+'</div><div class="class-homework"><span class="eyebrow">Todas las tareas pendientes</span>'+todo+'</div></div>'+
  '<div class="card span4"><div class="eyebrow">Tareas pendientes</div><div class="big">'+homework.length+'</div><button class="btn secondary" onclick="go(\'tasks\')">Ver tareas</button><div class="home-sep"></div><div class="eyebrow">Último test</div>'+(last?'<div class="big small-big">'+last.score+'/'+last.total+'</div><p class="muted">'+(last.reviewed?'Corregido':'Pendiente de corrección')+'</p>':'<p class="muted">Todavía no hay intentos.</p>')+'<button class="btn secondary" onclick="go(\'tests\')">Ir a tests</button><div class="home-sep"></div><div class="eyebrow">Dudas</div><div class="big small-big">'+pendingDoubts+'</div></div>'+
  '<div class="card span12"><div class="eyebrow">Temas 1–10</div>'+Object.entries(topics).map(([n,t])=>'<div class="topic"><b>Tema '+n+'</b><span>'+t.name+'</span><span class="right pill">'+(pct(n)===null?'Próximamente':pct(n)+'%')+'</span></div>').join('')+'</div></div>';
}

function syllabus(){
  return '<div class="themes">'+Object.entries(topics).map(([n,t])=>{
    const p=pct(n),head='<div class="theme-head" onclick="this.parentElement.classList.toggle(\'open\')"><div><div class="eyebrow">Tema '+n+'</div><b>'+t.name+'</b></div><span class="right pill">'+(p===null?'Próximamente':p+'%')+'</span></div>';
    if(!t.items.length)return '<div class="theme">'+head+'<div class="theme-body"><div class="coming-soon"><div class="coming-icon">＋</div><div><h3>Aún no hay contenido</h3><p class="muted">Lo iremos completando cuando lleguemos a este tema.</p></div></div></div></div>';
    const body='<div class="theme-body"><div class="material-zone"><div class="zone-title"><div><span class="eyebrow">Material</span><h3>Estudiar y practicar</h3></div><span class="pill">'+materials[n].length+' archivos</span></div><div class="material-grid">'+materials[n].map(materialCard).join('')+'</div></div><div class="knowledge-title"><div><span class="eyebrow">Progreso</span><h3>Qué debería saber Pere</h3></div></div>'+t.items.map((x,i)=>{const s=getStatus(n,i),dot=s==='mastered'?'green':s==='review'?'amber':'red';return '<div class="topic"><span class="dot '+dot+'"></span><div><b>'+x+'</b></div><select class="right status-select" onchange="setStatus(\''+n+'\','+i+',this.value)"><option value="pending" '+(s==='pending'?'selected':'')+'>⚪ Pendiente</option><option value="review" '+(s==='review'?'selected':'')+'>🟡 Tengo dudas</option><option value="mastered" '+(s==='mastered'?'selected':'')+'>🟢 Lo entiendo</option></select></div>'}).join('')+'</div>';
    return '<div class="theme">'+head+body+'</div>';
  }).join('')+'</div>';
}

function taskCard(t,plan=false){
  const pr={low:'Baja',normal:'Normal',high:'Alta'}[t.priority]||'Normal';
  const check=plan?'<div class="task-check">★</div>':'<button type="button" class="task-check task-check-button" data-task-id="'+t.id+'" aria-label="'+(t.status==='done'?'Reabrir tarea':'Marcar tarea como hecha')+'" title="'+(t.status==='done'?'Reabrir tarea':'Marcar como hecha')+'" onclick="taskStatus('+t.id+',\''+(t.status==='done'?'pending':'done')+'\')">'+(t.status==='done'?'✓':'')+'</button>'; return '<div class="task-card '+(t.status==='done'?'done':'pending-orange')+' '+(plan?'class-plan-task':'')+'">'+check+'<div class="task-main"><div class="task-top"><div><span class="eyebrow">'+(plan?'PLAN DE CLASE · ':'')+escapeHtml(t.topic)+'</span><h3>'+escapeHtml(t.title)+'</h3></div><span class="priority '+t.priority+'">'+pr+'</span></div>'+(t.description?richText(t.description):'')+'<div class="task-meta"><span>📅 '+(t.due_date?formatDate(t.due_date,false):'Sin fecha')+'</span></div></div><div class="task-actions">'+(uiRole()==='teacher'?'<button class="text-btn" onclick="editTask('+t.id+')">Editar</button>':'')+(!plan?'<button type="button" data-task-id="'+t.id+'" class="btn '+(t.status==='done'?'secondary':'')+'" onclick="taskStatus('+t.id+',\''+(t.status==='done'?'pending':'done')+'\')">'+(t.status==='done'?'Reabrir':'Hecha ✓')+'</button>':'')+'</div></div>';
}
function tasks(){
  const pending=sortedPendingHomework(),done=state.tasks.filter(t=>t.status==='done'&&!isClassPlan(t)).sort((a,b)=>String(b.completed_at||'').localeCompare(String(a.completed_at||'')));
  const list='<div class="card span7"><div class="eyebrow">Tareas</div><h2>'+pending.length+' pendientes</h2><p class="muted">Aquí solo aparecen deberes y trabajo entre clases. Las tutorías están en el apartado Clases.</p>'+(pending.length?pending.map(t=>taskCard(t)).join(''):'<div class="empty">No hay tareas pendientes.</div>')+(done.length?'<h3 class="section-gap">Completadas</h3>'+done.map(t=>taskCard(t)).join(''):'')+'</div>';
  const form=uiRole()==='teacher'?'<div class="card span5"><div class="eyebrow">Nueva tarea</div><h2>Asignar a Pere</h2><input id="ttitle" placeholder="Ej. Hacer test Tema 5"><select id="ttopic" class="status-select">'+themeOptions(true)+'</select><input id="tdue" type="date"><select id="tpriority" class="status-select"><option value="normal">Prioridad normal</option><option value="high">Prioridad alta</option><option value="low">Prioridad baja</option></select><textarea id="tdesc" rows="6" placeholder="Escribe las instrucciones con párrafos y saltos de línea. Se mostrarán respetando el formato."></textarea><button class="btn" onclick="addTask()">Añadir tarea</button></div>':'<div class="card span5"><div class="eyebrow">Tu lista</div><h2>Haz una y sigue</h2><div class="task-summary"><strong>'+pending.length+'</strong><span>pendientes</span></div></div>';
  return '<div class="grid">'+list+form+'</div>';
}

function topicOrder(a,b){return (Number((String(a.topic||a.title).match(/\d+/)||[])[0])||999)-(Number((String(b.topic||b.title).match(/\d+/)||[])[0])||999)||String(a.title||a.topic).localeCompare(String(b.title||b.topic),'es',{numeric:true})}
async function saveDoubtAnswer(id){try{await api('doubt_answer',{id,answer:document.querySelector('#answer-'+id).value,resolved:document.querySelector('#resolved-'+id).checked});await load()}catch(e){alert(e.message)}}
async function classDone(id,done){try{await api('class_done',{id,done});await load()}catch(e){alert(e.message)}}
function doubts(){
  return '<div class="grid"><div class="card span7"><div class="eyebrow">Dudas</div><h2>'+(uiRole()==='teacher'?'Para revisar con Pere':'Mis dudas')+'</h2>'+(state.doubts.length?state.doubts.slice().sort(topicOrder).map(d=>'<div class="doubt"><b>'+escapeHtml(d.topic)+'</b><p>'+escapeHtml(d.message)+'</p><span class="pill">'+escapeHtml(d.category)+' · '+escapeHtml(d.role)+'</span>'+(uiRole()==='teacher'?'<textarea id="answer-'+d.id+'" rows="5" placeholder="Escribe tu respuesta para Pere">'+escapeHtml(d.teacher_answer||'')+'</textarea><label><input type="checkbox" id="resolved-'+d.id+'" '+(d.resolved?'checked':'')+'> Resuelta</label><button class="btn" onclick="saveDoubtAnswer('+d.id+')">Guardar respuesta</button>':(d.teacher_answer?'<div class="teacher-feedback"><b>Natalia:</b>'+richText(d.teacher_answer)+'</div>':'')+(d.resolved?'<div class="sync">✓ resuelta</div>':''))+'</div>').join(''):'<div class="empty">Todavía no hay dudas.</div>')+'</div><div class="card span5"><div class="eyebrow">Nueva duda</div><h2>¿En qué tema?</h2><select id="dtopic" class="status-select">'+themeOptions(false)+'</select><select id="dcat" class="status-select"><option>No entiendo el concepto</option><option>No sé qué fórmula elegir</option><option>Entiendo la fórmula pero no la cuenta</option><option>Me sale otro resultado</option><option>No sé interpretar el resultado</option></select><textarea id="dmsg" rows="5" placeholder="Escribe aquí la duda concreta..."></textarea><button class="btn" onclick="addDoubt()">Guardar duda</button></div></div>';
}

function classStatus(s){if(s.status!=='done'&&sessionDateTime(s)<new Date())return 'Sin realizar · reprogramar';return {pending:'Pendiente',accepted:'Confirmada',rejected:'Rechazada',done:'Realizada'}[s.status]||s.status}
function classStatusClass(s){if(s.status!=='done'&&sessionDateTime(s)<new Date())return 'overdue';return s.status==='done'?'done':s.status==='accepted'?'accepted':s.status==='rejected'?'rejected':'pending'}
function classCalendarMonth(year,month,sessions){
  const first=new Date(year,month,1),days=new Date(year,month+1,0).getDate();
  const offset=(first.getDay()+6)%7;
  const cells=[];
  for(let i=0;i<offset;i++)cells.push('<div class="month-day empty-day"></div>');
  for(let d=1;d<=days;d++){
    const date=year+'-'+String(month+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    const ss=sessions.filter(s=>s.session_date===date);
    cells.push('<div class="month-day '+(ss.length?'has-class':'')+'"><div class="day-number">'+d+'</div>'+ss.map(s=>'<button type="button" class="calendar-class-chip '+classStatusClass(s)+'" onclick="jumpClass('+s.id+')"><span>'+escapeHtml(s.focus||'Tutoría')+'</span><small>'+s.start_time+'</small></button>').join('')+'</div>');
  }
  const title=new Date(year,month,1).toLocaleDateString('es-ES',{month:'long',year:'numeric'});
  return '<div class="month-card"><h3>'+title.charAt(0).toUpperCase()+title.slice(1)+'</h3><div class="month-weekdays"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div><div class="month-grid">'+cells.join('')+'</div></div>';
}
function classesCalendar(){
  const sessions=state.sessions.slice().sort((a,b)=>String(a.session_date).localeCompare(String(b.session_date)));
  if(!sessions.length)return '<div class="empty">Todavía no hay clases programadas.</div>';
  const months=[...new Set(sessions.map(s=>s.session_date.slice(0,7)))];
  return '<div class="classes-calendar">'+months.map(key=>{const [y,m]=key.split('-').map(Number);return classCalendarMonth(y,m-1,sessions)}).join('')+'</div>';
}
function classDetailCard(s){
  const label=classStatus(s);
  return '<article class="class-detail '+classStatusClass(s)+'" id="class-session-'+s.id+'"><div class="class-detail-head"><div class="class-date-badge"><strong>'+new Date(s.session_date+'T12:00:00').getDate()+'</strong><span>'+new Date(s.session_date+'T12:00:00').toLocaleDateString('es-ES',{month:'short'}).replace('.','')+'</span></div><div class="class-detail-title"><span class="eyebrow">'+label+'</span><h3>'+escapeHtml(s.focus||'Tutoría')+'</h3><p>'+s.start_time+'–'+s.end_time+'</p></div><div class="class-detail-actions">'+(uiRole()==='teacher'?'<button class="text-btn" onclick="editSession('+s.id+')">Mover / editar clase</button><button class="btn secondary" onclick="classDone('+s.id+','+(s.status!=='done')+')">'+(s.status==='done'?'Reabrir':'Marcar realizada')+'</button>':'')+(uiRole()==='student'&&role==='student'&&s.status==='pending'?'<button class="accept" onclick="sessionStatus('+s.id+',\'accepted\')">Aceptar</button><button class="reject" onclick="sessionStatus('+s.id+',\'rejected\')">Rechazar</button>':'')+'</div></div>'+(s.plan_text?'<div class="class-plan-content"><span class="eyebrow">Plan de la clase</span>'+richText(s.plan_text)+(uiRole()==='teacher'?'<button type="button" class="text-btn" onclick="editSession('+s.id+')">Editar plan</button>':'')+'</div>':'<div class="empty compact">Esta clase todavía no tiene un plan detallado.</div>')+'</article>';
}
function jumpClass(id){document.querySelector('#class-session-'+id)?.scrollIntoView({behavior:'smooth',block:'start'})}
function classesView(){
  const sessions=state.sessions.slice().sort((a,b)=>String(a.session_date).localeCompare(String(b.session_date)));
  const done=sessions.filter(s=>s.status==='done').length;
  const upcoming=sessions.filter(s=>['pending','accepted'].includes(s.status)&&sessionDateTime(s)>=new Date()).length;
  const form=uiRole()==='teacher'?'<div class="card class-create"><div class="eyebrow">Nueva clase</div><h2>Programar tutoría</h2><label>Fecha</label><input id="sdate" type="date"><div class="time-row"><div><label>Inicio</label><input id="sstart" type="time"></div><div><label>Fin</label><input id="send" type="time"></div></div><label>Temas</label><input id="sfocus" placeholder="Ej. Temas 2 y 3"><label>Plan de la clase</label><textarea id="splan" rows="8" placeholder="Puedes escribir introducción, bloques horarios y descansos. Los saltos de línea se respetan."></textarea><button type="button" class="btn" onclick="addSession()">Añadir clase</button><div class="class-create-sep"></div><div class="eyebrow">Disponibilidad</div><p class="muted">Si necesitáis cuadrar otro día, podéis seguir añadiendo huecos aquí.</p><select id="aday" class="status-select"><option>Lunes</option><option>Martes</option><option>Miércoles</option><option>Jueves</option><option>Viernes</option><option>Sábado</option><option>Domingo</option></select><div class="time-row"><input id="astart" type="time"><input id="aend" type="time"></div><button class="btn secondary" onclick="addAvail()">Añadir disponibilidad</button></div>':'<div class="card class-create"><div class="eyebrow">Clases</div><h2>Tu calendario</h2><p class="muted">Aquí tienes las tutorías pasadas y las siguientes. En cada una aparece el plan separado por bloques.</p></div>';
  return '<div class="grid"><div class="card span12 classes-overview"><div><span class="eyebrow">Clases</span><h2>Calendario de tutorías</h2><p class="muted">Un vistazo rápido a qué hemos visto y qué viene después.</p></div><div class="class-kpis"><div><strong>'+done+'</strong><span>realizada'+(done===1?'':'s')+'</span></div><div><strong>'+upcoming+'</strong><span>próxima'+(upcoming===1?'':'s')+'</span></div></div></div><div class="card span12">'+classesCalendar()+'</div><div class="card span8"><div class="eyebrow">Detalle</div><h2>Plan de cada clase</h2><div class="classes-list">'+(sessions.length?sessions.map(classDetailCard).join(''):'<div class="empty">No hay clases todavía.</div>')+'</div></div><div class="span4">'+form+'</div></div>';
}
function calendar(){return classesView()}

function latestAttempt(testId){return state.attempts.filter(a=>a.test_id===testId&&a.submitted_at).sort((a,b)=>String(b.submitted_at).localeCompare(String(a.submitted_at)))[0]||null}
function testsView(){
  if(activeTest)return activeTestView();
  if(reviewData)return reviewView();
  if(uiRole()==='teacher')return teacherTestsView();
  return studentTestsView();
}
function scorePct(a){return a&&a.total?Math.round((a.score/a.total)*100):0}
function submittedAttempts(){return state.attempts.filter(a=>a.submitted_at).sort((a,b)=>String(a.submitted_at).localeCompare(String(b.submitted_at)))}
function evolutionChart(attempts){
  const data=attempts.slice(-8);
  if(!data.length)return '<div class="empty compact">Haz tu primer test y aquí aparecerá tu evolución.</div>';
  if(data.length===1)return '<div class="single-score"><strong>'+scorePct(data[0])+'%</strong><span>Primer intento registrado</span></div>';
  const w=620,h=180,pad=30;
  const pts=data.map((a,i)=>{
    const x=pad+i*((w-pad*2)/(data.length-1));
    const y=h-pad-(scorePct(a)/100)*(h-pad*2);
    return {x,y,p:scorePct(a),a};
  });
  const lines=pts.slice(1).map((p,i)=>'<line x1="'+pts[i].x+'" y1="'+pts[i].y+'" x2="'+p.x+'" y2="'+p.y+'" class="evo-line"/>').join('');
  const dots=pts.map((p,i)=>'<g><circle cx="'+p.x+'" cy="'+p.y+'" r="5" class="evo-dot"/><text x="'+p.x+'" y="'+(p.y-11)+'" text-anchor="middle" class="evo-value">'+p.p+'%</text><text x="'+p.x+'" y="'+(h-5)+'" text-anchor="middle" class="evo-label">'+(i+1)+'</text></g>').join('');
  return '<div class="evolution-chart"><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Evolución de puntuaciones"><line x1="'+pad+'" y1="'+(h-pad)+'" x2="'+(w-pad)+'" y2="'+(h-pad)+'" class="evo-axis"/><line x1="'+pad+'" y1="'+pad+'" x2="'+pad+'" y2="'+(h-pad)+'" class="evo-axis"/><text x="5" y="'+(pad+4)+'" class="evo-axis-label">100%</text><text x="9" y="'+(h-pad+4)+'" class="evo-axis-label">0%</text>'+lines+dots+'</svg><div class="evo-caption">Últimos '+data.length+' intentos · del más antiguo al más reciente</div></div>';
}
function studentProgressBlock(){
  const attempts=submittedAttempts();
  if(!attempts.length)return '<div class="card span12 score-progress-card"><div class="eyebrow">Mi evolución</div><h2>Aquí verás cómo mejoras</h2><p class="muted">Cuando envíes tu primer test empezaremos a guardar tus puntuaciones y podrás compararlas con las siguientes.</p></div>';
  const latest=attempts[attempts.length-1];
  const best=attempts.reduce((x,y)=>scorePct(y)>scorePct(x)?y:x,attempts[0]);
  const avg=Math.round(attempts.reduce((s,a)=>s+scorePct(a),0)/attempts.length);
  const first=attempts[0];
  const diff=scorePct(latest)-scorePct(first);
  const trend=attempts.length<2?'Primer intento':diff>0?'+'+diff+' puntos desde el primero':diff<0?diff+' puntos desde el primero':'Igual que el primero';
  return '<div class="card span12 score-progress-card"><div class="score-progress-head"><div><div class="eyebrow">Mi evolución</div><h2>Cómo voy en los tests</h2><p class="muted">No mires solo una nota: mira la tendencia.</p></div><div class="trend-pill '+(diff>0?'up':diff<0?'down':'')+'">'+trend+'</div></div><div class="score-kpis"><div><span>Último</span><strong>'+scorePct(latest)+'%</strong><small>'+latest.score+'/'+latest.total+'</small></div><div><span>Mejor marca</span><strong>'+scorePct(best)+'%</strong><small>'+best.score+'/'+best.total+'</small></div><div><span>Media</span><strong>'+avg+'%</strong><small>'+attempts.length+' intento'+(attempts.length===1?'':'s')+'</small></div></div>'+evolutionChart(attempts)+'</div>';
}
function studentAttemptHistory(){
  const attempts=submittedAttempts().slice().reverse();
  if(!attempts.length)return '';
  return '<div class="card span12"><div class="eyebrow">Historial</div><h2>Mis resultados</h2><div class="student-history">'+attempts.map(a=>{const t=state.tests.find(x=>x.id===a.test_id);const p=scorePct(a);return '<div class="history-row"><div class="history-score '+(p>=70?'good':p>=50?'mid':'low')+'">'+p+'%</div><div class="history-main"><b>'+escapeHtml(t?.title||a.test_id)+'</b><small>'+formatDateTime(a.submitted_at)+' · '+a.score+'/'+a.total+' aciertos</small></div><span class="pill">'+(a.reviewed?'Corregido':'Pendiente de Natalia')+'</span>'+'<button type="button" class="btn secondary" onclick="startTest(\''+a.test_id+'\')">Repetir</button>'+(a.reviewed?'<button type="button" class="btn secondary" onclick="viewAttempt('+a.id+')">Ver corrección</button>':'')+'</div>'}).join('')+'</div></div>';
}
function studentTestsView(){
  return '<div class="grid">'+studentProgressBlock()+'<div class="card span12"><div class="eyebrow">Tests</div><h2>Hazlos aquí, sin papel</h2><p class="muted">Marca A/B/C y envía. Tu resultado se guardará en la evolución.</p><div class="test-list">'+state.tests.slice().sort(topicOrder).map(t=>{const a=latestAttempt(t.id);return '<div class="test-card"><div><span class="eyebrow">'+escapeHtml(t.topic)+'</span><h3>'+escapeHtml(t.title)+'</h3><p>'+t.question_count+' preguntas</p>'+(a?'<span class="pill">Último: '+scorePct(a)+'% · '+a.score+'/'+a.total+' · '+(a.reviewed?'Corregido':'Enviado')+'</span>':'<span class="pill">Sin hacer</span>')+'</div><div class="test-card-actions"><button class="btn" onclick="startTest(\''+t.id+'\')">'+(a?'Repetir':'Empezar')+'</button>'+(a&&a.reviewed?'<button class="btn secondary" onclick="viewAttempt('+a.id+')">Ver corrección</button>':'')+'</div></div>'}).join('')+'</div></div>'+studentAttemptHistory()+'</div>';
}
function teacherTestsView(){
  const attempts=state.attempts.filter(a=>a.submitted_at);
  return '<div class="grid"><div class="card span5"><div class="eyebrow">Tests disponibles</div><h2>'+state.tests.length+' tests interactivos</h2>'+state.tests.slice().sort(topicOrder).map(t=>'<div class="topic"><div><b>'+escapeHtml(t.title)+'</b><small class="muted"><br>'+t.question_count+' preguntas</small></div><button class="btn secondary" onclick="startTest(\''+t.id+'\')">Abrir test</button></div>').join('')+'</div><div class="card span7"><div class="eyebrow">Resultados de Pere</div><h2>Intentos</h2>'+(attempts.length?attempts.map(a=>{const t=state.tests.find(x=>x.id===a.test_id);return '<div class="attempt-row"><div><b>'+escapeHtml(t?.title||a.test_id)+'</b><small>'+formatDateTime(a.submitted_at)+'</small></div><div class="attempt-score">'+a.score+'/'+a.total+'</div><span class="pill">'+(a.reviewed?'Corregido':'Pendiente')+'</span><button class="btn secondary" onclick="viewAttempt('+a.id+')">Corregir</button></div>'}).join(''):'<div class="empty">Todavía no hay intentos enviados.</div>')+'</div></div>';
}
async function startTest(testId){
  try{
    
    const data=await api('test_open',{test_id:testId});
    if(role==='teacher'){
      activeTest={...data,attempt_id:null,preview:true};
    }else{
      activeTest={...data,attempt_id:null,preview:false};
    }
    testAnswers={};reviewData=null;view='tests';render();scrollTo(0,0);
  }catch(e){
    openModal('No se pudo abrir el test','<p>'+escapeHtml(e.message||'Error al abrir el test')+'</p><div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Aceptar</button></div>');
  }
}
function activeTestView(){
  const q=activeTest.questions;
  return '<div class="card test-runner"><div class="test-runner-head"><div><span class="eyebrow">'+escapeHtml(activeTest.test.topic)+'</span><h2>'+escapeHtml(activeTest.test.title)+'</h2><p>'+q.length+' preguntas · una sola respuesta'+(activeTest.preview?' · Vista previa de Natalia':'')+'</p></div><button type="button" class="btn secondary" onclick="cancelTest()">Salir</button></div><div class="test-questions">'+q.map(x=>'<div class="test-question"><div class="q-number">'+x.position+'</div><div class="q-body"><h3>'+escapeHtml(x.question_text)+'</h3>'+['A','B','C'].map(o=>{const txt=x['option_'+o.toLowerCase()];return '<label class="test-option"><input type="radio" name="q'+x.id+'" value="'+o+'" onchange="pickAnswer('+x.id+',\''+o+'\')"> <b>'+o+')</b> '+escapeHtml(txt)+(activeTest.preview&&x.correct_option===o?' <strong class="correct-answer">✓ Correcta</strong>':'')+'</label>'}).join('')+'</div></div>').join('')+'</div><div class="test-submit-bar"><span id="answeredCount">0/'+q.length+' respondidas</span><button class="btn" onclick="submitTest()">Enviar test</button></div></div>';
}
function pickAnswer(id,opt){testAnswers[id]=opt;const el=document.querySelector('#answeredCount');if(el)el.textContent=Object.keys(testAnswers).length+'/'+activeTest.questions.length+' respondidas'}
function cancelTest(){if(activeTest.preview||confirm('¿Salir del test sin enviar las respuestas?')){activeTest=null;testAnswers={};render()}}
async function submitTest(){
  const total=activeTest.questions.length,answered=Object.keys(testAnswers).length;
  if(activeTest.preview){
    activeTest=null;testAnswers={};render();scrollTo(0,0);
    openModal('Vista previa finalizada','<p>Esta repetición era una vista previa de Natalia y no se ha guardado como intento de Pere.</p><div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Aceptar</button></div>');
    return;
  }
  if(answered<total&&!confirm('Faltan '+(total-answered)+' preguntas. ¿Enviar igualmente?'))return;
  try{
    const answers=Object.entries(testAnswers).map(([question_id,selected_option])=>({question_id:Number(question_id),selected_option}));
    if(!activeTest.attempt_id)activeTest.attempt_id=(await api('test_start',{test_id:activeTest.test.id})).attempt_id;
    lastSubmit=await api('test_submit',{attempt_id:activeTest.attempt_id,answers});
    activeTest=null;testAnswers={};await load();view='tests';render();scrollTo(0,0);
    openModal('Test enviado','<div class="result-big">'+lastSubmit.score+'/'+lastSubmit.total+'</div><p>Resultado registrado. Natalia ya puede ver aciertos y fallos y preparar la corrección.</p><div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Aceptar</button></div>');
  }catch(e){
    openModal('No se pudo enviar el test','<p>'+escapeHtml(e.message||'Error al enviar el test')+'</p><div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Aceptar</button></div>');
  }
}
async function viewAttempt(id){try{reviewData=await api('attempt_detail',{attempt_id:id});activeTest=null;view='tests';render();scrollTo(0,0)}catch(e){alert(e.message)}}
function reviewView(){
  const a=reviewData.attempt;
  if(!reviewData.answers)return '<div class="card"><span class="eyebrow">Resultado</span><h2>'+a.score+'/'+a.total+'</h2><p class="muted">Natalia todavía no ha publicado la corrección.</p><button class="btn secondary" onclick="closeReview()">Volver</button></div>';
  const teacher=role==='teacher'&&!previewStudent;
  const rows=reviewData.answers.map(x=>{const an=x.answer||{},selected=an.selected_option||'—';const doubt=!!an.had_doubt;return '<div class="review-q '+(an.is_correct?'ok':'bad')+(doubt?' doubt-marked':'')+'"><div class="review-head"><b>'+x.position+'. '+escapeHtml(x.question_text)+'</b><div class="review-badges"><span class="pill">'+(an.is_correct?'✓ Acierto':'✕ Fallo')+'</span>'+(doubt?'<span class="pill doubt-pill">? Tenía duda</span>':'')+'</div></div><p><b>Pere:</b> '+selected+(selected!=='—'?' · '+escapeHtml(x['option_'+selected.toLowerCase()]):'')+'</p><p><b>Correcta:</b> '+x.correct_option+' · '+escapeHtml(x['option_'+x.correct_option.toLowerCase()])+'</p>'+(teacher?'<label class="doubt-toggle"><input type="checkbox" data-doubt="'+(an.id||'')+'" '+(doubt?'checked':'')+'> Marcar que Pere tenía duda en esta pregunta</label><textarea data-feedback="'+(an.id||'')+'" rows="2" placeholder="Corrección o explicación para Pere...">'+escapeHtml(an.teacher_feedback||'')+'</textarea>':an.teacher_feedback?'<div class="teacher-feedback"><b>Natalia:</b> '+escapeHtml(an.teacher_feedback)+'</div>':'')+'</div>'}).join('');
  return '<div class="card"><div class="review-summary"><div><span class="eyebrow">Corrección</span><h2>'+a.score+'/'+a.total+'</h2><p>'+formatDateTime(a.submitted_at)+'</p></div><button class="btn secondary" onclick="closeReview()">Volver</button></div>'+rows+(teacher?'<div class="review-footer"><textarea id="teacherNote" rows="3" placeholder="Comentario general para Pere...">'+escapeHtml(a.teacher_note||'')+'</textarea><button class="btn" onclick="saveReview('+a.id+')">Guardar y mostrar corrección a Pere</button></div>':a.teacher_note?'<div class="teacher-note"><b>Comentario general de Natalia:</b><br>'+escapeHtml(a.teacher_note)+'</div>':'')+'</div>';
}
function closeReview(){reviewData=null;render()}
async function saveReview(id){
  const feedback=[...document.querySelectorAll('[data-feedback]')].filter(x=>x.dataset.feedback).map(x=>{const id=Number(x.dataset.feedback);const d=document.querySelector('[data-doubt="'+id+'"]');return {answer_id:id,feedback:x.value,had_doubt:!!d?.checked}});
  await api('attempt_review',{attempt_id:id,feedback,teacher_note:document.querySelector('#teacherNote')?.value||''});
  reviewData=null;await load();render();
}

function activityView(){
  if(role!=='teacher')return '<div class="empty">No disponible.</div>';
  if(!activitySessions.length)return '<div class="card"><div class="eyebrow">Actividad de Pere</div><h2>Entradas y tiempo activo</h2><button class="btn" onclick="refreshActivity()">Cargar actividad</button></div>';
  const now=Date.now(),today=new Date();today.setHours(0,0,0,0);
  const week=now-7*86400000;
  const todaySec=activitySessions.filter(s=>new Date(s.started_at)>=today).reduce((a,s)=>a+(s.active_seconds||0),0);
  const weekSec=activitySessions.filter(s=>new Date(s.started_at).getTime()>=week).reduce((a,s)=>a+(s.active_seconds||0),0);
  const last=activitySessions[0];
  const fmt=s=>s<60?s+' s':Math.floor(s/60)+' min '+(s%60)+' s';
  return '<div class="grid"><div class="card span4"><div class="eyebrow">Hoy</div><div class="big">'+fmt(todaySec)+'</div><p class="muted">tiempo activo</p></div><div class="card span4"><div class="eyebrow">Últimos 7 días</div><div class="big">'+fmt(weekSec)+'</div><p class="muted">tiempo activo</p></div><div class="card span4"><div class="eyebrow">Última entrada</div><div class="activity-last">'+(last?formatDateTime(last.started_at):'—')+'</div><button class="btn secondary" onclick="refreshActivity()">Actualizar</button></div><div class="card span12"><div class="eyebrow">Sesiones</div><h2>Cuándo entra y cuánto tiempo está</h2><div class="activity-list">'+activitySessions.map(s=>{const online=!s.ended_at&&(now-new Date(s.last_seen).getTime()<75000);return '<div class="activity-row"><span class="status-dot '+(online?'online':'')+'"></span><div><b>'+formatDateTime(s.started_at)+'</b><small>Última actividad: '+formatDateTime(s.last_seen)+'</small></div><div class="right activity-duration">'+fmt(s.active_seconds||0)+'</div><span class="pill">'+(online?'Ahora mismo':'Finalizada')+'</span></div>'}).join('')+'</div></div></div>';
}
async function refreshActivity(){activitySessions=(await api('activity_list',{})).sessions||[];view='activity';render()}

function openModal(title,body){closeModal();document.body.insertAdjacentHTML('beforeend','<div id="modal" class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="modal-card"><div class="modal-head"><div><span class="eyebrow">Pere Study</span><h2>'+escapeHtml(title)+'</h2></div><button class="modal-close" onclick="closeModal()">×</button></div>'+body+'</div></div>')}
function closeModal(){document.querySelector('#modal')?.remove()}
function editTask(id){const t=state.tasks.find(x=>x.id===id);if(!t)return;openModal('Editar tarea','<input id="etitle" value="'+escapeHtml(t.title)+'"><select id="etopic" class="status-select">'+themeOptions(true,t.topic)+'</select><input id="edue" type="date" value="'+(t.due_date||'')+'"><select id="epriority" class="status-select"><option value="high" '+(t.priority==='high'?'selected':'')+'>Prioridad alta</option><option value="normal" '+(t.priority==='normal'?'selected':'')+'>Prioridad normal</option><option value="low" '+(t.priority==='low'?'selected':'')+'>Prioridad baja</option></select><textarea id="edesc" rows="5">'+escapeHtml(t.description||'')+'</textarea><div class="modal-actions"><button class="btn secondary" onclick="closeModal()">Cancelar</button><button class="btn" onclick="saveTask('+id+')">Guardar</button></div>')}
async function saveTask(id){const title=document.querySelector('#etitle').value.trim();if(!title)return;await api('task_update',{id,title,topic:document.querySelector('#etopic').value,due_date:document.querySelector('#edue').value||null,priority:document.querySelector('#epriority').value,description:document.querySelector('#edesc').value.trim()});closeModal();await load()}
function editSession(id){const s=state.sessions.find(x=>x.id===id);if(!s)return;openModal('Editar clase','<label>Fecha</label><input id="esdate" type="date" value="'+s.session_date+'"><div class="time-row"><div><label>Inicio</label><input id="esstart" type="time" value="'+s.start_time+'"></div><div><label>Fin</label><input id="esend" type="time" value="'+s.end_time+'"></div></div><label>Temas</label><input id="esfocus" value="'+escapeHtml(s.focus||'')+'" placeholder="Ej. Temas 2 y 3"><label>Plan de la clase</label><textarea id="esplan" rows="9" placeholder="Plan de la clase...">'+escapeHtml(s.plan_text||'')+'</textarea><p class="muted">Puedes poner uno o varios temas y organizar el plan con párrafos y horarios.</p><div class="modal-actions"><button class="btn secondary" onclick="closeModal()">Cancelar</button><button class="btn" onclick="saveSession('+id+')">Guardar</button></div>')}
async function saveSession(id){const d=document.querySelector('#esdate').value,a=document.querySelector('#esstart').value,e=document.querySelector('#esend').value,f=document.querySelector('#esfocus').value.trim(),p=document.querySelector('#esplan')?.value.trim()||'';if(!d||!a||!e)return;if(e<=a){openModal('Revisa el horario','<p>La hora de fin tiene que ser posterior a la de inicio.</p><div class="modal-actions"><button class="btn" onclick="closeModal()">Aceptar</button></div>');return}await api('session_update',{id,session_date:d,start_time:a,end_time:e,focus:f||'Tutoría',plan_text:p});closeModal();await load()}

function go(v){
  if(v==='activity'&&role!=='teacher')return;
  view=v;reviewData=null;activeTest=null;
  document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.view===v));
  if(v==='activity'&&!activitySessions.length){refreshActivity();return}
  render();
}
function render(){
  const effective=uiRole();
  document.querySelector('#title').textContent=effective==='teacher'?'Buenos días, Natalia':'Hola, Pere';
  document.querySelector('#subtitle').textContent=effective==='teacher'?'Todo el seguimiento en un solo sitio.':'Mira qué toca y sigue.';
  document.querySelector('#userName').textContent=effective==='teacher'?'Natalia':'Pere';
  document.querySelector('#userRole').textContent=effective==='teacher'?'Profesora':'Alumno';
  const roleBtn=document.querySelector('#role');
  if(role==='teacher'){roleBtn.style.display='block';roleBtn.textContent=previewStudent?'Volver a Natalia':'Vista Pere'}else roleBtn.style.display='none';
  document.querySelector('#activityNav').style.display=role==='teacher'&&!previewStudent?'block':'none';const switchBtn=document.querySelector('#studentSwitch');if(switchBtn){switchBtn.style.display=role==='teacher'&&!previewStudent?'inline-flex':'none';switchBtn.onclick=()=>location.href='alvaro/'}
  app.innerHTML=view==='home'?home():view==='syllabus'?syllabus():view==='tasks'?tasks():view==='classes'?classesView():view==='tests'?testsView():view==='doubts'?doubts():view==='calendar'?classesView():activityView();
}

async function addTask(){const title=document.querySelector('#ttitle').value.trim();if(!title)return;await api('task_create',{title,topic:document.querySelector('#ttopic').value,due_date:document.querySelector('#tdue').value||null,priority:document.querySelector('#tpriority').value,description:document.querySelector('#tdesc').value.trim()});await load()}
async function taskStatus(id,status){const controls=[...document.querySelectorAll('[data-task-id="'+id+'"]')];controls.forEach(x=>x.disabled=true);try{await api('task_status',{id,status});await load()}catch(e){controls.forEach(x=>x.disabled=false);openModal('No se pudo actualizar la tarea','<p>'+escapeHtml(e.message||'Error al actualizar')+'</p><div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Aceptar</button></div>')}}
async function addDoubt(){const message=document.querySelector('#dmsg').value.trim();if(!message)return;await api('doubt',{topic:document.querySelector('#dtopic').value,category:document.querySelector('#dcat').value,message});await load()}
async function resolveDoubt(id){await api('resolve',{id});await load()}
async function addAvail(){const a=document.querySelector('#astart').value,e=document.querySelector('#aend').value;if(!a||!e)return;await api('availability',{day:document.querySelector('#aday').value,start_time:a,end_time:e});await load()}
async function addSession(){const d=document.querySelector('#sdate').value,a=document.querySelector('#sstart').value,e=document.querySelector('#send').value,f=document.querySelector('#sfocus').value.trim(),p=document.querySelector('#splan')?.value.trim()||'';if(!d||!a||!e)return;if(e<=a){openModal('Revisa el horario','<p>La hora de fin tiene que ser posterior a la de inicio.</p><div class="modal-actions"><button class="btn" onclick="closeModal()">Aceptar</button></div>');return}await api('session',{session_date:d,start_time:a,end_time:e,focus:f||'Tutoría',plan_text:p});await load()}
async function sessionStatus(id,status){await api('session_status',{id,status});await load()}

async function startActivity(){
  if(role!=='student'||activityId)return;
  try{
    activityId=(await api('activity_start',{device:navigator.userAgent})).id;
    activityPaused=document.visibilityState!=='visible';
    activityTimer=setInterval(()=>{if(activityId&&!activityPaused)api('activity_ping',{id:activityId}).catch(()=>{})},30000);
  }catch(e){}
}
document.addEventListener('visibilitychange',()=>{
  if(role!=='student'||!activityId)return;
  if(document.visibilityState==='hidden'){activityPaused=true;api('activity_ping',{id:activityId}).catch(()=>{})}
  else{api('activity_touch',{id:activityId}).catch(()=>{});activityPaused=false}
});
window.addEventListener('pagehide',()=>{
  if(role!=='student'||!activityId||activityPaused)return;
  fetch(API+"?api=activity_end",{method:"POST",headers:{"content-type":"application/json","x-pere-access":ACCESS},body:JSON.stringify({id:activityId}),keepalive:true}).catch(()=>{});
});

function accessError(message="Introduce tu código privado de acceso."){
  let overlay=document.querySelector('#access-gate');
  if(!overlay){overlay=document.createElement('div');overlay.id='access-gate';overlay.className='access-screen';document.body.appendChild(overlay)}
  overlay.innerHTML='<div class="card access-card"><div class="logo">P</div><h1>Pere Study</h1><p>'+escapeHtml(message)+'</p><form id="access-form"><label for="access-code">Código privado</label><input id="access-code" type="password" autocomplete="off" required placeholder="Tu código de acceso"><button class="btn" type="submit">Entrar</button></form><p class="muted">El enlace de la plataforma permanece igual.</p></div>';
  document.querySelector('#access-form').onsubmit=async e=>{e.preventDefault();ACCESS=document.querySelector('#access-code').value.trim();await load()};
}
async function load(){
  try{
    state=await api('state');
    role=state.role;
    try{localStorage.setItem(role==='student'?'pere-study-student':'pere-study-teacher',ACCESS);localStorage.removeItem('pere-study-access')}catch(e){}
    document.querySelector('#access-gate')?.remove();
    state.tasks=state.tasks||[];state.sessions=state.sessions||[];state.tests=state.tests||[];state.attempts=state.attempts||[];
    render();
    if(role==='student')startActivity();
  }catch(e){
    if(e.status===403){try{localStorage.removeItem(storageKey)}catch(_){};ACCESS="";accessError("Código no válido. Introduce el código privado actualizado.")}
    else if(!state.role)accessError("No se pudo conectar. Inténtalo de nuevo.");
    else openModal('No se pudo sincronizar','<p>'+escapeHtml(e.message)+'</p><div class="modal-actions"><button class="btn" onclick="closeModal()">Aceptar</button></div>');
  }
}

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));
document.querySelector('#role').onclick=()=>{if(role!=='teacher')return;previewStudent=!previewStudent;if(previewStudent&&view==='activity')view='home';render()};
if(!ACCESS)accessError();else load();
