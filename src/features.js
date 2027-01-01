export function start(){

// No campo url de cada curso, cole o link HTTPS público de validação emitido pela instituição.
// Sem link, o curso continua visível e o botão de verificação fica oculto.
window.certificados = [
  {nome:"CYBR — Princípios de Cibersegurança", instituicao:"SENAI", ano:"2026", horas:8, url:""},
  {nome:"Privacidade e Proteção de Dados (LGPD)", instituicao:"SENAI", ano:"2026", horas:4, url:""},
  {nome:"Prevenção e Reação aos Incidentes Cibernéticos", instituicao:"SENAI", ano:"2026", horas:4, url:""},
  {nome:"Por Dentro da Segurança Cibernética", instituicao:"SENAI", ano:"2026", horas:4, url:""},
  {nome:"Segurança da Informação Básico", instituicao:"Cursa", ano:"2026", url:""},
  {nome:"Python Básico", instituicao:"Fundação Bradesco", ano:"2026", url:""},
  {nome:"Site Simples com HTML, CSS e JavaScript", instituicao:"Fundação Bradesco", ano:"2026", url:""},
  {nome:"Administrando Banco de Dados", instituicao:"Fundação Bradesco", ano:"2026", url:""}
];



// Superfície paramétrica. As curvas são projetadas diretamente no canvas.
function drawOrbit(ctx,size,phase,dx=0,dy=0){
  const {cos,sin,PI}=Math, tau=2*PI;
  const a=.18*sin(phase*.59)+dx*.22;
  const tilt=.75+.12*sin(phase*.73)+dy*.2;
  const ca=cos(a),sa=sin(a),ct=cos(tilt),st=sin(tilt);
  ctx.clearRect(0,0,size,size);
  ctx.save();ctx.translate(size/2,size/2);ctx.scale(size/660,size/660);
  ctx.rotate(-.57);
  ctx.globalCompositeOperation='lighter';
  const N=96, steps=240;
  for(let j=0;j<N;j++){
    const u=tau*j/N;
    ctx.beginPath();
    for(let i=0;i<=steps;i++){
      const v=tau*i/steps;
      const w=u+v*2+phase*.32;
      const r=172+83*cos(w)+29*sin(3*v+phase);
      const x=r*cos(v),y=r*sin(v);
      const z=102*sin(w)+81*sin(3*v-phase*.55);
      const X=x*ca+z*sa,Y=y*ct-(z*ca-x*sa)*st;
      ctx.lineTo(X,Y);
    }
    ctx.lineWidth=.94;
    ctx.strokeStyle='rgba(245,245,245,'+(.40+.24*cos(u*3+phase)+.14*sin(u*2))+')';
    ctx.stroke();
  }
  ctx.restore();
}

// Controle da animação e da interação com o ponteiro.
function initOrbit(canvas,button){
  const ctx=canvas.getContext('2d');
  if(!ctx){button.hidden=true;return}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduced.matches,visible=true,handle=0,last=0,phase=0,dx=0,dy=0,x=0,y=0;
  function render(){drawOrbit(ctx,canvas.width,phase,dx,dy)}
  function step(now){
    handle=0;
    if(!visible || paused || document.hidden)return;
    if(now-last>=40){
      phase+=Math.min(80,now-last)*.00033;
      dx+=(x-dx)*.1;dy+=(y-dy)*.1;
      render();last=now;
    }
    start();
  }
  function start(){
    if(!paused&&visible&&!handle&&!document.hidden)handle=requestAnimationFrame(step);
  }
  function fit(){
    const size=Math.max(430,Math.min(1200,Math.round(canvas.clientWidth*(window.devicePixelRatio||1))));
    if(size!==canvas.width)canvas.width=canvas.height=size;
    render();
  }
  function sync(){
    const label=paused?t('Animar','Play animation'):t('Pausar animação','Pause motion');
    button.setAttribute('aria-label',label);button.title=label;
    button.innerHTML='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(paused?'M8 5l10 7-10 7z':'M8 6v12m8-12v12')+'"/></svg>';
    start();
  }
  button.onclick=()=>{paused=!paused;sync()};
  canvas.onpointermove=e=>{
    if(e.pointerType==='touch')return;
    const rect=canvas.getBoundingClientRect();
    x=2*(e.clientX-rect.left)/rect.width-1;
    y=2*(e.clientY-rect.top)/rect.height-1;
  };
  canvas.onpointerleave=()=>{x=y=0};
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;start();
  }).observe(canvas);
  document.addEventListener('visibilitychange',start);
  window.addEventListener('resize',fit);
  reduced.addEventListener?.('change',event=>{paused=event.matches;sync()});
  fit();sync();
}



'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const en = document.documentElement.lang === 'en';
const t = (pt,eng) => en ? eng : pt;
const count = n => n.toLocaleString(en ? 'en-US':'pt-BR');

// Navegação e preferências
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').textContent=open?'×':'☰';
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && $('#nav').classList.contains('open')){menu(false); $('#menu').focus()}
});
$('#lang').onclick=function(){this.hash=location.hash};
// Certificados. Só exibe links públicos configurados pelo titular.
const credentials=$('#credentials');
if(window.certificados?.length){
  const schools=[...new Set(window.certificados.map(item=>item.instituicao))];
  for(const name of ['',...schools]){
    const btn=document.createElement('button');
    btn.textContent=name||t('Todos','All');
    btn.setAttribute('aria-pressed',String(!name));
    btn.onclick=()=>{
      all('#schools button').forEach(el=>el.setAttribute('aria-pressed',String(btn===el)));
      filterSchool(name);
    };
    $('#schools').append(btn);
  }
  function filterSchool(name){
    const chosen=window.certificados.filter(item=>!name||item.instituicao===name);
    const hours=chosen.reduce((sum,item)=>sum+Number(item.horas||0),0);
    const complete=chosen.every(item=>item.horas);
    $('#stats').textContent=chosen.length+(chosen.length===1?t(' curso',' course'):t(' cursos',' courses'))+
      (name?(complete?' / '+hours+' h':''):' / '+schools.length+t(' instituições',' institutions'));
    all('.credential').forEach((el,i)=>el.hidden=!chosen.includes(window.certificados[i]));
  }
  credentials.replaceChildren();
  for(const item of window.certificados){
    const el=document.createElement('div'),info=document.createElement('div'),title=document.createElement('b');
    el.className='credential';info.className='mono';
    info.textContent=[item.instituicao,item.ano,item.horas?item.horas+' h':''].filter(Boolean).join(' / ');
    title.textContent=item.nome;el.append(info,title);
    if(item.url){
      try{
        const url=new URL(item.url);
        if(url.protocol==='https:'){
          const link=document.createElement('a');
          link.href=url.href;link.rel='noopener noreferrer';link.target='_blank';
          link.textContent=t('Validar certificado ↗','Verify certificate ↗');
          el.append(link);
        }
      }catch{/* Um endereço inválido não interrompe a página. */}
    }
    credentials.append(el);
  }
  filterSchool("");
}

// Amostra fixa de 24 horas, encerrada às 10h. Os gráficos usam totais por hora.
const totals=[73,90,78,96,74,129,90,88,75,46,58,42,49,30,23,19,33,24,37,45,60,81,107,168];
const incidents=[
  ['09:42','ana.s',t('5 falhas + 1 acesso','5 failures + 1 sign-in'),t('Prioridade alta','High priority'),t('Cinco falhas em dois minutos precederam um acesso em dispositivo novo. Eu confirmaria a sessão com Ana e revisaria o histórico do segundo fator.','Five failures in two minutes preceded a sign-in from a new device. I would confirm the session with Ana and review second-factor history.'),true],
  ['09:45','pedro.m',t('1 falha + 1 acesso','1 failure + 1 sign-in'),t('Prioridade baixa','Low priority'),t('Pedro entrou pelo dispositivo habitual logo após uma única falha. Eu procuraria outras falhas recentes antes de encerrar a análise.','Pedro signed in on his usual device shortly after one failure. I would look for other recent failures before closing the case.'),false],
  ['09:51','servico.backup',t('1 acesso','1 sign-in'),t('Atividade prevista','Expected activity'),t('O horário e o servidor coincidem com a cópia agendada. A origem e o volume do tráfego foram comparados com o registro da tarefa no caso IR–02.','Time and server match the scheduled backup. The traffic source and volume were compared with the job log in IR–02.'),false],
  ['02:10','joao.r',t('2 falhas','2 failures'),t('Revisar horário','Review timing'),t('Duas falhas fora do turno, sem sucesso posterior. Eu verificaria se havia manutenção prevista para a conta.','Two failures outside the shift without a subsequent sign-in. I would check for scheduled maintenance involving this account.'),true],
  ['18:16','lara.p',t('1 acesso','1 sign-in'),t('Atividade rotineira','Routine activity'),t('No dia anterior, Lara usou o dispositivo registrado durante o expediente. O histórico recente é compatível com esse acesso.','On the previous day, Lara used a registered device during her shift. Recent history is consistent with this sign-in.'),false]
];
function renderSOC(hours){
  const values=totals.slice(-hours);
  const cases=incidents.filter(([time])=>((Number(time.slice(0,2))+14)%24)>=24-hours);
  all('#period button').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.hours)===hours)));
  $('#metrics').innerHTML=[
    [values.reduce((a,b)=>a+b,0),t('Eventos totais','Total events')],
    [cases.length,t('Casos em destaque','Featured cases')],
    [cases.filter(item=>item[5]).length,t('Para investigar','To investigate')]
  ].map(([num,title])=>'<div><strong>'+count(num)+'</strong><span>'+title+'</span></div>').join('');
  const labels=values.map((n,i)=>String((34-hours+i)%24).padStart(2,'0')+':00');
  const points=values.map((n,i)=>[i*900/(values.length-1),125-n*.68].join(',')).join(' ');
  $('#plot').innerHTML='<div class="chart"><svg viewBox="0 0 900 130" preserveAspectRatio="none" role="img"><defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="white" stop-opacity=".29"/><stop offset="1" stop-color="white" stop-opacity=".01"/></linearGradient></defs><polygon points="0,130 '+points+' 900,130" fill="url(#fade)"/><polyline points="'+points+'" stroke="white" stroke-width="2" vector-effect="non-scaling-stroke" fill="none"/></svg></div><div class="axis mono">'+[0,.25,.5,.75,1].map(n=>'<span>'+labels[Math.round((hours-1)*n)]+'</span>').join('')+'</div>';
  $('#plot svg').setAttribute('aria-label',t('Eventos por hora. ','Events per hour. ')+values.map((n,i)=>labels[i]+' — '+n).join(', '));
  $('#events').innerHTML=cases.map(([time,name,desc])=>'<button><time>'+time+'</time>'+name+'<b>'+desc+'</b></button>').join('');
  const buttons=all('#events button');
  function show(index){
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
    $('#evidence').innerHTML='<h3>'+cases[index][3]+'</h3><p>'+cases[index][4]+'</p>';
    const id={'ana.s':'ir01','servico.backup':'ir02'}[cases[index][1]];
    if(id){
      const link=document.createElement('a');
      link.href='#'+id;
      link.textContent=t('Abrir relatório ','Open report ')+'IR–'+id.slice(-2)+' ↘';
      link.onclick=()=>{ $('#'+id).open=true };
      $('#evidence').append(link);
    }
  }
  buttons.forEach((btn,i)=>btn.onclick=()=>show(i));show(0);
}
all('#period button').forEach(btn=>btn.onclick=()=>renderSOC(Number(btn.dataset.hours)));
renderSOC(24);


function highlight(){
  const active=all('main section').filter(el=>el.getBoundingClientRect().top<window.innerHeight*.36).pop();
  const section=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3?$('#contato'):active;
  for(const link of all('#nav a')){
    const selected=section && link.hash==='#'+section.id;
    link.classList.toggle('active',!!selected);
    if(selected)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',highlight,{passive:true});
highlight();

// Terminal de navegação. Aceita apenas os atalhos desta página.
const term=$('#console'), reply=$('#response'), command=$('#command');
const routes=new Map([
  ['whoami','#sobre'],['skills','#skills'],['projects','#projetos'],
  ['soc','#soc'],['reports','#relatorios'],['certs','#certificados']
]);
function runShortcut(raw){
  const key=raw.trim().toLowerCase();
  command.value='';
  if(routes.has(key)){
    term.close();
    const target=$(routes.get(key));
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    location.hash=routes.get(key);
    return;
  }
  if(key==='clear'){
    reply.textContent='';
  }else if(key==='help'||!key){
    reply.textContent=t('Escolha um atalho ou digite um comando.','Choose a shortcut or type a command.');
  }else{
    reply.textContent=t('Comando desconhecido. Digite help para ver as opções.','Unknown command. Type help to see your options.');
  }
  command.focus();
}
for(const shortcut of ['help',...routes.keys(),'clear']){
  const button=document.createElement('button');
  button.textContent=shortcut;
  button.onclick=()=>runShortcut(shortcut);
  $('#shortcuts').append(button);
}
$('#shell').onsubmit=e=>{e.preventDefault();runShortcut(command.value)};
function openTerminal(){
  menu(false);
  if(!term.open)term.showModal();
  runShortcut('help');
}
$('#prompt').onclick=openTerminal;
$('#exit').onclick=()=>term.close();
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog').open){
    e.preventDefault();
    if(term.open)term.close();else openTerminal();
  }
});
function revealReport(){
  if(['#ir01','#ir02'].includes(location.hash))$(location.hash).open=true;
}
window.addEventListener('hashchange',revealReport);
revealReport();
initOrbit($('#orbit'),$('#motion'));



'use strict';
const dialog=$('dialog');
const work=$('#workspace');
const outcome='<div class="output" role="status"></div>';
function actions(primary){
  return '<div class="actions"><button id="apply">'+primary+'</button><button id="reset">'+t('Reiniciar','Reset')+'</button></div>';
}
function switches(options){
  return '<div class="switch">'+options.map((s,i)=>'<button aria-pressed="'+(i===0)+'">'+s+'</button>').join('')+'</div>';
}
function choose(callback){
  const buttons=all('#workspace .switch button');
  buttons.forEach((btn,i)=>btn.onclick=()=>{
    buttons.forEach(item=>item.setAttribute('aria-pressed',String(btn===item)));
    callback(i);
  });
}
function result(s){$('#workspace .output').textContent=s}
function checks(names,initial=[]){
  return names.map((s,i)=>'<label><input type="checkbox" '+(initial.includes(i)?'checked':'')+'>'+s+'</label>').join('');
}
const logData=[
  ['02:09:51','joao.r',false,'pc-04'],['02:10:16','joao.r',false,'pc-04'],
  ...['09:40:02','09:40:32','09:40:58','09:41:10','09:41:49'].map(time=>[time,'ana.s',false,'pc-17']),
  ['09:42:02','ana.s',true,'pc-17'],['09:45:06','pedro.m',false,'pc-08'],
  ['09:45:18','pedro.m',true,'pc-08'],['09:51:00','servico.backup',true,'srv-02']
];
function logLab(){
  work.innerHTML='<p>'+t('Amostra de autenticações da madrugada e da manhã. Busque uma conta, um dispositivo ou um horário.','Sample of overnight and morning sign-ins. Search for an account, device or time.')+'</p><label>'+t('Filtrar registros','Filter logs')+'<input type="search" id="query" placeholder="ana.s / pc-17 / 09:42"></label>'+switches(t(['Todos','Falhas','Sucessos'],['All','Failures','Successes']))+outcome+'<div id="lines"></div>';
  let mode=0;
  function filter(){
    const q=$('#query').value.trim().toLowerCase();
    const rows=logData.filter(([time,name,ok,device])=>(mode===0||ok===(mode===2))&&[time,name,device].some(s=>s.includes(q)));
    const failures=rows.filter(r=>!r[2]).length;
    result(rows.length?t('Falhas ','Failures ')+failures+t('   /   Sucessos ','   /   Successes ')+(rows.length-failures):t('Nenhum registro encontrado.','No matching records.'));
    $('#lines').innerHTML=rows.map(([time,name,ok,device])=>'<div class="logline"><time>'+time+'</time><b>'+name+'</b><span>'+device+'</span><span>'+(ok?t('Sucesso','Success'):t('Falha','Failure'))+'</span></div>').join('');
  }
  $('#query').oninput=filter;choose(i=>{mode=i;filter()});filter();
}
function phishLab(){
  const names=t(['Prazo de dez minutos','Uso de uma saudação','Destino diferente do portal oficial','Pedido de senha'],['Ten-minute deadline','Use of a greeting','Destination differs from official portal','Password request']);
  work.innerHTML='<p>'+t('Na empresa fictícia, o único portal de acesso é equipe.example. Marque os sinais de risco na mensagem.','The fictional company uses only equipe.example for sign-ins. Select the warning signs in this message.')+'</p><div class="message">'+t('Olá! Sua conta será suspensa em 10 minutos.\nConfirme sua senha agora em validar.example.','Hello! Your account will be suspended in 10 minutes.\nConfirm your password now at validar.example.')+'</div>'+checks(names)+actions(t('Ver análise','Review'))+outcome;
  result(t('Selecione os indícios e confira sua análise.','Select the indicators, then review your analysis.'));
  $('#apply').onclick=()=>{
    const answers=all('#workspace input');
    const hits=[0,2,3].filter(i=>answers[i].checked).length;
    result(hits+t(' de 3 sinais identificados.',' of 3 warning signs found.')+(answers[1].checked?t(' A saudação por si só é neutra.',' The greeting alone is neutral.'):'')+t('\nA urgência, o domínio diferente e a solicitação de senha justificam encaminhar a mensagem para análise.','\nUrgency, a different domain and a request for a password warrant flagging the message for review.'));
  };
  $('#reset').onclick=phishLab;
}
async function digest(data){
  const bytes=await globalThis.crypto.subtle.digest('SHA-256',data);
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
let revision=0;
function hashLab(){
  ++revision;
  const a=t('ambiente=producao\nregistro_de_eventos=ativo','environment=production\nlogging=enabled');
  const b=t('ambiente=producao\nregistro_de_eventos=inativo','environment=production\nlogging=disabled');
  work.innerHTML='<p>'+t('Compare duas versões por SHA-256. Os arquivos ficam no seu dispositivo.','Compare versions with SHA-256. Files stay on your device.')+'</p>'+switches(t(['Textos','Arquivos'],['Text','Files']))+'<div id="sources"></div>'+outcome+'<details id="hashDetails"><summary>'+t('Ver hashes','View hashes')+'</summary>'+t('Referência','Reference')+'<code id="first"></code>'+t('Atual','Current')+'<code id="second"></code></details>';
  function setup(mode){
    const labels=t(['Referência','Versão atual'],['Reference','Current version']);
    $('#sources').innerHTML=labels.map((label,i)=>'<label>'+label+(mode?'<input type="file">':'<textarea spellcheck="false" rows="2" '+(i?'':'readonly')+'>'+(i?b:a)+'</textarea>')+'</label>').join('')+(mode?'<p>'+t('Limite de 20 MiB por arquivo.','Limit of 20 MiB per file.')+'</p><div class="actions"><button id="reset">'+t('Limpar','Clear')+'</button></div>':actions(t('Usar referência','Use reference')));
    const inputs=all(mode?'#sources input':'#sources textarea');
    const hashes=$('#hashDetails');
    async function update(){
      const id=++revision;
      hashes.hidden=true;
      result(t('Comparando…','Comparing…'));
      try{
        let buffers;
        if(mode){
          const files=inputs.map(el=>el.files[0]);
          if(files.some(f=>!f))return result(t('Escolha os dois arquivos.','Select both files.'));
          if(files.some(f=>f.size>20*1024*1024))return result(t('Escolha arquivos de até 20 MiB cada.','Select files of up to 20 MiB each.'));
          buffers=await Promise.all(files.map(f=>f.arrayBuffer()));
        }else buffers=inputs.map(el=>new TextEncoder().encode(el.value));
        const [first,second]=await Promise.all(buffers.map(digest));
        if(id!==revision)return;
        $('#first').textContent=first;$('#second').textContent=second;
        hashes.hidden=false;
        result(first===second?t('Os dois hashes coincidem.','Both hashes match.'):t('Alteração detectada. Os hashes são diferentes.','Change detected. The hashes differ.'));
      }catch{
        if(id!==revision)return;
        if(mode)result(t('Falha ao ler ou calcular o hash. Tente um navegador com Web Crypto disponível.','Could not read or hash files. Try a browser with Web Crypto available.'));
        else result(t('Comparação direta, sem SHA-256. ','Direct comparison without SHA-256. ')+(inputs[0].value===inputs[1].value?t('Textos iguais.','Same text.'):t('Textos diferentes.','Different text.')));
      }
    }
    inputs.forEach(input=>input[mode?'onchange':'oninput']=update);
    if(!mode)$('#apply').onclick=()=>{inputs[1].value=inputs[0].value;return update()};
    $('#reset').onclick=()=>setup(mode);update();
  }
  choose(setup);setup(0);
}
function irLab(){
  const steps=t([
    ['Ana não reconhece o acesso de 09:42. Você tem autorização para conter a sessão. Qual é a primeira decisão?','Aguardar o próximo turno','Registrar as evidências e revogar a sessão suspeita','Manter uma sessão indevida ativa prolonga a exposição. Preserve os registros e contenha o acesso.',1],
    ['Sessão revogada. Qual é o próximo passo?','Revisar as ações da conta e os fatores cadastrados','Encerrar o caso sem revisar o histórico','Revogar a sessão não esclarece o que aconteceu durante o acesso.',0],
    ['A revisão terminou. O que documentar?','Apenas o nome da conta','Linha do tempo, impacto, ações e confirmação da recuperação','O nome da conta não explica o impacto nem como o acesso foi recuperado.',1]
  ],[
    ['Ana does not recognize the 09:42 session. You are authorized to contain it. What comes first?','Wait until the next shift','Document evidence and revoke the suspicious session','Leaving an unauthorized session open prolongs exposure. Preserve the record and contain the session.',1],
    ['Session revoked. What comes next?','Review account activity and registered factors','Close without reviewing the history','Revocation alone does not establish what happened during the session.',0],
    ['The review is complete. What should be recorded?','Only the account name','Timeline, impact, actions and confirmation of recovery','A name alone does not describe impact or recovery.',1]
  ]);
  let step=0;
  function view(){
    if(step===steps.length){
      work.innerHTML='<p>'+t('Simulação concluída. Você preservou as evidências, conteve o acesso, revisou o impacto e documentou a recuperação.','Simulation complete. You preserved evidence, contained access, reviewed impact and documented recovery.')+'</p><div class="actions"><button id="reset">'+t('Repetir','Run again')+'</button></div>';$('#reset').onclick=irLab;$('#reset').focus();return;
    }
    const [q,a,b,hint,correct]=steps[step];
    work.innerHTML='<p class="mono">IR–01 / 0'+(step+1)+' / 03</p><p>'+q+'</p><div class="actions"><button>'+a+'</button><button>'+b+'</button></div>'+outcome;
    result(t('Escolha uma resposta.','Choose one option.'));
    const buttons=all('#workspace .actions button');
    buttons.forEach((btn,i)=>btn.onclick=()=>{if(i===correct){step++;view()}else result(hint)});
    if(step)buttons[0].focus();
  }
  view();
}
function networkLab(){
  const flows=[['srv-02','192.0.2.20','HTTPS',820],['pc-17','192.0.2.14','HTTPS',62],['pc-08','192.0.2.30','HTTPS',46],['pc-08','192.0.2.53','DNS',2],['pc-17','192.0.2.53','DNS',1]];
  const options=[t('Todos','All'),'HTTPS','DNS'];
  work.innerHTML='<p>'+t('Tráfego simulado das 09:51 às 09:56. Cada barra mostra a parcela do volume filtrado.','Simulated traffic from 09:51 to 09:56. Each bar shows its share of the filtered volume.')+'</p>'+switches(options)+outcome+'<div id="flows"></div><p>'+t('No caso IR–02, o registro do backup explica a transferência de 820 MB.','In IR–02, the backup job record explains the 820 MB transfer.')+'</p>';
  function filter(i){
    const rows=flows.filter(row=>!i||row[2]===options[i]);
    const total=rows.reduce((sum,row)=>sum+row[3],0);
    const byDevice={};
    for(const [device,,,volume] of rows)byDevice[device]=(byDevice[device]||0)+volume;
    const top=Object.entries(byDevice).sort((a,b)=>b[1]-a[1])[0];
    result(total+' MB  /  '+t('Maior volume em ','Highest volume on ')+top[0]+' ('+top[1]+' MB)');
    $('#flows').innerHTML=rows.map(([source,dest,p,mb])=>'<div class="netbar"><div class="row"><span>'+source+' → '+dest+' · '+p+'</span><b>'+mb+' MB</b></div><div><i style="width:'+mb*100/total+'%"></i></div></div>').join('');
  }
  choose(filter);filter(0);
}
function auditLab(){
  const names=t(['Consultar logs','Abrir chamados','Gerenciar usuários','Excluir registros'],['Read logs','Open tickets','Manage users','Delete records']);
  work.innerHTML='<p>'+t('O perfil de analista deste cenário só precisa consultar logs e abrir chamados. Ajuste as permissões.','In this scenario, the analyst only needs to read logs and open tickets. Adjust the permissions.')+'</p>'+checks(names,[0,2])+outcome+actions(t('Aplicar regra','Apply policy'));
  const boxes=all('#workspace input');
  function audit(){
    const extra=names.filter((n,i)=>i>1&&boxes[i].checked);
    const missing=names.filter((n,i)=>i<2&&!boxes[i].checked);
    result([extra.length?t('Em excesso — ','Excess — ')+extra.join(', '):'',missing.length?t('Em falta — ','Missing — ')+missing.join(', '):''].filter(Boolean).join('\n')||t('Perfil em conformidade com a regra.','Profile matches policy.'));
  }
  boxes.forEach(box=>box.onchange=audit);
  $('#apply').onclick=()=>{boxes.forEach((box,i)=>box.checked=i<2);audit()};
  $('#reset').onclick=auditLab;audit();
}
const labs={log:logLab,phish:phishLab,hash:hashLab,ir:irLab,network:networkLab,audit:auditLab};
all('[data-lab]').forEach(button=>button.onclick=()=>{
  $('#labTitle').textContent=button.querySelector('.cardTitle').textContent;
  labs[button.dataset.lab]();dialog.showModal();dialog.scrollTop=0;
});
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{revision++;work.replaceChildren()};
dialog.onclick=event=>{
  if(event.target!==dialog)return;
  const box=dialog.getBoundingClientRect();
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
};



(()=>{
const hero=document.querySelector('.intro'),portrait=hero.querySelector('img'),greet=document.createElement('output'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
portrait.after(greet);
portrait.tabIndex=0;portrait.setAttribute('role','button');
function nameAvatar(){portrait.setAttribute('aria-label',document.documentElement.lang==='en'?'Say hi to Victor':'Dar um oi ao Victor')}
nameAvatar();
function lean(x){
 portrait.style.setProperty('--shift',x*11+'px');
 portrait.style.setProperty('--lean',x*2.8+'deg');
}
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&!reduce.matches)lean(2*e.clientX/hero.clientWidth-1);
});
document.documentElement.addEventListener('pointerleave',()=>lean(0));
let timer,wave;
function hello(){
 clearTimeout(timer);wave?.cancel();
 greet.textContent=document.documentElement.lang==='en'?'Hey! 👋':'Oi! 👋';
 greet.classList.add('show');
 if(!reduce.matches)wave=portrait.animate([{rotate:'0deg'},{rotate:'-3deg',offset:.35},{rotate:'1deg',offset:.72},{rotate:'0deg'}],{duration:820,easing:'ease-in-out'});
 timer=setTimeout(()=>{greet.classList.remove('show');greet.textContent=''},2100);
}

portrait.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)hello()}};

const english=document.documentElement.lang==='en';
if(english)hero.querySelector('.pill span').textContent="Let's talk";
const theme=document.querySelector('#theme');
theme.ariaLabel=english?'Toggle theme':'Alternar tema';
theme.onclick=()=>{const dark=document.documentElement.classList.toggle('night');theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-pressed',dark)};
document.addEventListener('click',ev=>{
 if(ev.target.closest('a,button,input,dialog,summary,select,textarea')||hero.getBoundingClientRect().bottom<80)return;
 hello();
 if(reduce.matches)return;
 const ring=document.createElement('div');
 ring.style.cssText='position:fixed;border:2px solid #99ebff;border-radius:50%;width:20px;height:20px;pointer-events:none;z-index:30;left:'+(ev.clientX-10)+'px;top:'+(ev.clientY-10)+'px';
 document.body.append(ring);
 ring.animate([{transform:'scale(.3)'},{transform:'scale(3)',opacity:0}],{duration:460,easing:'ease-out'}).onfinish=()=>ring.remove();
});
})();

}