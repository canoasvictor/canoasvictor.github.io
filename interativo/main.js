'use strict';
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const html = document.documentElement;
const read = k => {try {return localStorage.getItem('vc:'+k)}catch{return null}};
function save(k,value){try{localStorage.setItem('vc:'+k,value)}catch{/* private browsing */}}
let en = (new URL(location.href).searchParams.get('lang') || read('lang')) === 'en';
const t = (pt,english) => en ? english : pt;
const gitUrl = 'https://github.com/canoasvictor';
const dialog = $('#dialog'), view = $('#dialog-body');
const nav = $('#nav'), menu = $('.hamburger'), hero = $('.hero');
const languageNodes = $$('[data-en]').map(node=>[node,node.textContent,node.dataset.en]);
const langLabels = $$('[data-label]').map(node=>[node,node.getAttribute('aria-label'),node.dataset.label]);
function setLanguage(){
  html.lang=t('pt-BR','en');
  document.title=t('Victor Canoas — Cibersegurança e Blue Team','Victor Canoas — Cybersecurity and Blue Team');
  languageNodes.forEach(([n,p,e])=>n.textContent=t(p,e));
  langLabels.forEach(([n,p,e])=>n.setAttribute('aria-label',t(p,e)));
  $('#language').setAttribute('aria-label',t('Switch to English','Mudar para português'));
  setTheme(); motionLabel(); drawCourses(); renderLabs(); drawSoc();
}
$('#language').onclick = () => {
  en=!en;
  const lang=t('pt','en'),url=new URL(location.href);
  save('lang',lang);
  url.searchParams.set('lang',lang);
  if(location.protocol!=='file:')try{history.replaceState(null,'',url)}catch{}
  setLanguage();
};
function setTheme(){
  const light=html.dataset.theme==='light';
  $('#theme').innerHTML=icon(light?'moon':'sun');
  $('#theme').setAttribute('aria-label',light?t('Ativar tema escuro','Switch to dark mode'):t('Ativar tema claro','Switch to light mode'));
  $('meta[name="theme-color"]').content=light?'#d7eaff':'#04163b';
}
$('#theme').onclick=()=>{
  html.dataset.theme=html.dataset.theme==='light'?'dark':'light';
  save('theme',html.dataset.theme);
  setTheme();
  paintStars(performance.now());
};
function setMenu(open=false){
  document.body.classList.toggle('menu-open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.innerHTML=icon(open?'cross':'menu');
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')==='false');
document.addEventListener('click',e=>{
  if(!e.target.closest('.hamburger') && (!e.target.closest('.tools') || e.target.closest('nav a'))) setMenu();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && document.body.classList.contains('menu-open')){setMenu();menu.focus()}
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k'){
    e.preventDefault();
    if(dialog.open && dialog.className==='cli')dialog.close();
    else{setMenu();openTerminal()}
  }
});
if(/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='⌘ K';
const links=$$('a',nav),sections=links.map(a=>$(a.hash));
function scrollMenu(){
  document.body.classList.toggle('scrolled',scrollY>34);
  let j=0;
  for(let i=1;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<innerHeight*.35)j=i;
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-6) j=sections.length-1;
  links.forEach((a,i)=>i===j?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',scrollMenu,{passive:true});
function modal(type,label,title,content){
  dialog.className=type;
  $('#dialog-label').textContent=label;
  $('#dialog-title').textContent=title;
  view.innerHTML=content;
  if(!dialog.open){
    const focused=document.activeElement;
    if(focused.closest('#cards'))dialog.dataset.restore=focused.dataset.lab;
    dialog.showModal();
  }
  $('#close').focus({preventScroll:true});
  dialog.scrollTop=0;
}
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog || e.target.closest('a[href^="#"]'))dialog.close()});
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  view.replaceChildren();resetFace();
  if(document.activeElement===document.body && dialog.className==='lab' && dialog.dataset.restore){
    $('#cards button[data-lab="'+dialog.dataset.restore+'"]')?.focus({preventScroll:true});
  }
  delete dialog.dataset.restore
});
function go(id){
  if(dialog.open) dialog.close();
  if(location.hash==='#'+id)document.getElementById(id).scrollIntoView();
  else location.hash=id;
}

// The 23 camera-facing poses are rendered from the same 3D model.
const portrait=$('#portrait'),motionButton=$('#motion'),stars=$('#dust'),pen=stars.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=read('motion')==='off'||(read('motion')===null&&reduced.matches);
let aim=0,angle=0,current='front',lookX=0,lookY=0,lastMove=0,visible=true;
let animation=0,previous=0,nextBlink=performance.now()+4200,expression='',expires=0;
const poses=new Map([['front',portrait.src]]);
const queue=['wink','blink',1,-1,3,-3,5,-5,7,-7,9,-9,11,-11,2,-2,4,-4,6,-6,8,-8,10,-10];
const frameKey=v=> typeof v==='number'?'p'+v:v;
const loading=new Set();
async function warm(frame){
  const key=frameKey(frame);
  if(poses.has(key)||loading.has(key))return;
  loading.add(key);
  const photo=new Image();
  photo.fetchPriority='low';
  photo.src='./assets/avatar/'+key+'.webp';
  try{await photo.decode();poses.set(key,photo.src)}catch{}finally{loading.delete(key)}
}
async function loadPoses(){
  if(paused||!visible||navigator.connection?.saveData)return;
  while(queue.length && visible && !paused) await Promise.all(queue.splice(0,3).map(warm));
}
function showFrame(key){
  if(key===current||!poses.has(key))return;
  current=key;portrait.src=poses.get(key);
}
function resetFace(){
  angle=aim=lookX=lookY=0;expression='';
  hero.style.setProperty('--mx',0);hero.style.setProperty('--my',0);
  showFrame('front');
}
function motionLabel(){
  motionButton.innerHTML=icon(paused?'play':'pause')+'<span>'+(paused?t('Retomar animação','Resume motion'):t('Pausar animação','Pause motion'))+'</span>';
  html.classList.toggle('paused',paused);html.classList.toggle('motion-on',!paused);
}
function toggleMotion(off){
  paused=off;
  motionLabel();resetFace();
  if(!paused){loadPoses();run()}
}
motionButton.onclick=()=>{toggleMotion(!paused);save('motion',paused?'off':'on')};
reduced.addEventListener('change',e=>{toggleMotion(e.matches);save('motion',e.matches?'off':'on')});
let points=[],skyW=0,skyH=0;
function sizeStars(){
  skyW=hero.clientWidth; skyH=hero.clientHeight;
  const scale=Math.min(devicePixelRatio||1,2);
  stars.width=skyW*scale;stars.height=skyH*scale;pen.setTransform(scale,0,0,scale,0,0);
  let seed=101;
  const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  points=Array.from({length:Math.min(155,Math.round(skyW*skyH/9300))},()=>[random()*skyW,random()*skyH,random(),random()*6.28]);
  paintStars(0);
}
function paintStars(time){
  pen.clearRect(0,0,skyW,skyH);
  pen.fillStyle=html.dataset.theme==='light'?'#327ed7':'#c4ebff';
  points.forEach(([x,y,r,p])=>{
    pen.globalAlpha=.18+.34*r+.15*Math.sin(time*.00085+p);
    const u=x+Math.sin(time*.00027+p)*9+lookX*r*8,v=y+9*Math.sin(time*.00031+p)+lookY*r*7;
    pen.beginPath();pen.arc(u,v,.43+r*1.1,0,Math.PI*2);pen.fill()
  });
  pen.globalAlpha=1;
}
const observer=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(visible){loadPoses();run()}else resetFace()
});
observer.observe(hero);
// A horizontal swipe moves the avatar without opening the conversation.
const character=$('#character');
let startedAt=null, dragged=false, holdUntil=0;
character.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return;
  startedAt=e.clientX;dragged=false;
});
character.addEventListener('pointermove',e=>{
  if(paused || !e.isPrimary || startedAt===null)return;
  if(Math.abs(startedAt-e.clientX)>9)dragged=true;
},{passive:true});
character.addEventListener('pointerup',e=>{
  if(!e.isPrimary)return;
  startedAt=null;
  if(dragged)holdUntil=performance.now()+1100;
});
character.addEventListener('pointercancel',()=>{startedAt=null;dragged=false});
hero.addEventListener('pointermove',e=>{
  if(paused || dialog.open || !e.isPrimary)return;
  const rect=hero.getBoundingClientRect();
  holdUntil=0;
  lookX=Math.max(-1,Math.min(1,e.clientX/rect.width*2-1));
  lookY=(e.clientY-rect.top)/rect.height*2-1;
  hero.style.setProperty('--mx',lookX);
  hero.style.setProperty('--my',lookY);
  aim=Math.max(-11,Math.min(11,lookX*15));lastMove=performance.now();
  if(navigator.connection?.saveData&&Math.round(aim))warm(Math.round(aim))
},{passive:true});
hero.addEventListener('pointerleave',e=>{startedAt=null;if(e.pointerType==='touch' && performance.now()<holdUntil)return;aim=lookX=lookY=0;hero.style.setProperty('--mx',0);hero.style.setProperty('--my',0)});
function run(){
  if(!animation && visible && !paused)animation=requestAnimationFrame(tick)
}
function tick(now){
  animation=0;
  if(paused||!visible)return;
  if(now-previous>=31){
    const dt=Math.min(90,(now-previous)||33);
    previous=now;
    if(now-lastMove>3100 || (holdUntil && now>holdUntil)){
      aim=0;holdUntil=0;
      if(lookX!==0||lookY!==0){lookX=lookY=0;hero.style.setProperty('--mx',0);hero.style.setProperty('--my',0)}
    }
    angle+=(aim-angle)*(1-Math.exp(-dt/80));
    if(Math.abs(angle-aim)<.04)angle=aim;
    if(now>expires)expression='';
    if(now>nextBlink && Math.abs(angle)<.55 && !dialog.open){
      nextBlink=now+3700+Math.random()*3400;
      expression='blink';expires=now+134;
    }
    const pose=Math.round(angle);
    if(expression)showFrame(expression);
    else if(!pose)showFrame('front');
    else if(poses.has('p'+pose))showFrame('p'+pose);
    else if(poses.has('p'+(pose-Math.sign(pose))))showFrame('p'+(pose-Math.sign(pose)));
    if(!dialog.open)paintStars(now)
  }
  run();
}
new ResizeObserver(()=>{sizeStars();scrollMenu()}).observe(hero);
sizeStars(); motionLabel();run();

function openChat(){
  if(!paused){aim=0;expression='wink';expires=performance.now()+680;showFrame('wink')}
  const choices=[
    [t('O que você faz?','What do you do?'),t('Estudo segurança defensiva e desenvolvo simulações para praticar análise de alertas, tráfego e acessos.','I study defensive security and build simulations for analyzing alerts, traffic and access.'),'sobre',t('Minha trajetória','My background')],
    [t('Por onde começo?','Where should I start?'),t('Comece pela análise de logs. Você vai identificar qual acesso precisa de investigação.','Try the log analysis lab. You’ll decide which login deserves investigation.'),'lab',t('Abrir laboratório','Start lab')],
    [t('Como você investiga alertas?','How do you investigate alerts?'),t('Cruzo os registros com o contexto. No painel SOC, você pode comparar um dispositivo novo com um backup agendado.','I check the context behind the events. In the SOC dashboard, you can compare an unfamiliar device to a scheduled backup.'),'soc',t('Explorar painel','Explore dashboard')],
    [t('Onde te encontro?','Where can I find you?'),t('No GitHub, como @canoasvictor. Lá você encontra meus repositórios públicos.','On GitHub as @canoasvictor. You’ll find my public repositories there.'),gitUrl,t('Abrir GitHub','Open GitHub')]
  ];
  modal('chat',t('Conversa guiada','Guided chat'),t('Oi, sou o Victor!','Hi, I’m Victor!'),
    '<div class="talk"><img src="./assets/avatar/wink.webp" alt=""><div aria-live="polite" id="message"></div></div><div class="choices"></div>');
  const message=$('#message');
  message.textContent=t('O que você quer saber?','What would you like to know?');
  const options=$('.choices',view);
  choices.forEach(([name,response,target,cta])=>{
    const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed','false');
    b.onclick=()=>{
      $$('button',options).forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
      message.textContent=response;
      const a=document.createElement(target==='lab'?'button':'a');
      if(target==='lab') a.onclick=()=>openLab(0);
      else if(target===gitUrl){a.href=gitUrl;a.target='_blank';a.rel='noopener noreferrer'}
      else a.href='#'+target;
      a.className='text-link';a.textContent=cta;message.append(a)
    };
    options.append(b);
  });
}
$$('[data-chat]').forEach(x=>x.onclick=e=>{
  if(x===character && e.detail>0 && dragged){dragged=false;return}
  openChat()
});
function openTerminal(){
  modal('cli','VC / Terminal',t('Terminal de navegação','Navigation terminal'),
    '<div id="log" role="log" aria-live="polite"></div><div class="commands"></div><form id="shell"><label for="command">vc ~ $</label><input id="command" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="help" maxlength="50"><button>'+t('Executar','Run')+'</button></form>');
  const log=$('#log'), input=$('#command');
  const list={whoami:'sobre',skills:'skills',projects:'projetos',soc:'soc',reports:'relatorios',certs:'certificados',home:'inicio'};
  const aliases={projetos:'projects',sobre:'whoami',certificados:'certs',relatorios:'reports',ajuda:'help',limpar:'clear',inicio:'home'};
  const names=['help',...Object.keys(list),'chat','clear'];
  function print(s){const row=document.createElement('p');row.textContent=s;log.append(row);log.scrollTop=log.scrollHeight}
  print(t('Escolha um atalho ou digite um comando.','Pick a shortcut or enter a command.'));
  function command(raw){
    let cmd=raw.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if(!cmd)return;
    if(Object.hasOwn(aliases,cmd))cmd=aliases[cmd];
    print('vc ~ $ '+raw);
    if(Object.hasOwn(list,cmd))return go(list[cmd]);
    if(cmd==='chat')return openChat();
    if(cmd==='clear')log.replaceChildren();
    else if(cmd==='help')print(names.join('  ·  ')+'  ·  lab 1–6');
    else if(/^lab [1-6]$/.test(cmd))return openLab(+cmd.slice(-1)-1);
    else print(t('Comando desconhecido. Digite help.','Unknown command. Try help.'));
    input.value='';input.focus();
  }
  names.forEach(name=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>command(name);$('.commands').append(b)});
  $('#shell').onsubmit=e=>{e.preventDefault();command(input.value)};
  input.focus();
}
$$('[data-terminal]').forEach(btn=>btn.onclick=openTerminal);
const certs=[
  [4,'AWS Security: Securing Generative AI on AWS'],
  [1,'CYBR — Princípios de Cibersegurança',8],[1,'Privacidade e Proteção de Dados (LGPD)',4],
  [1,'Prevenção e Reação aos Incidentes Cibernéticos',4],[1,'Por Dentro da Segurança Cibernética',4],
  [2,'Segurança da Informação Básico'],[3,'Python Básico'],[3,'Site Simples com HTML, CSS e JavaScript'],[3,'Administrando Banco de Dados']
];
const schools=$$('#schools button');
let institution=0;
function drawCourses(){
  schools.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===institution)));
  $('#courses').innerHTML=certs.filter(([id])=>!institution||institution===id).map(([id,name,hours])=>{
    const courseOnly=id===4;
    const meta=courseOnly?t('Curso','Course'):'2026'+(hours?' · '+hours+' h':'');
    return '<li>'+icon(courseOnly?'book':'medal')+'<strong lang="'+(courseOnly?'en':'pt-BR')+'">'+name+'</strong><span>'+schools[id].textContent+'</span><span>'+meta+'</span></li>'
  }).join('');
}
schools.forEach((b,i)=>b.onclick=()=>{institution=i;drawCourses()});
document.addEventListener('DOMContentLoaded',()=>{setLanguage();scrollMenu();if(location.hash==='#relatorios')$('#relatorios').scrollIntoView()});
