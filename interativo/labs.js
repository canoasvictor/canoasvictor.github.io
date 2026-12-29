'use strict';
const labs=[
  ['terminal','Análise de logs','Log analysis','Filtre os registros de acesso e descubra qual conta merece atenção.','Filter sign-in records and spot the account that needs review.'],
  ['mail','Detecção de phishing','Phishing detection','Leia uma mensagem suspeita e marque os sinais de fraude.','Inspect a suspicious message and mark the warning signs.'],
  ['file','Integridade de arquivos','File integrity','Compare duas configurações ou verifique arquivos locais.','Compare two configurations or check local files.'],
  ['shield','Resposta a incidentes','Incident response','Decida como agir quando alguém não reconhece um acesso.','Decide how to handle an unrecognized sign-in.'],
  ['network','Monitor de rede','Network monitor','Isole um protocolo e encontre o servidor com mais tráfego.','Filter by protocol and find the busiest server.'],
  ['lock','Auditoria de acessos','Access audit','Ajuste as permissões de uma conta de acordo com sua função.','Match account permissions to a team member’s role.']
];
const completed=new Set((read('labs')||'').split(',').filter(x=>/^[0-5]$/.test(x)).map(Number));
function renderLabs(){
  $('#count').textContent=completed.size+t(' de 6 concluídos',' of 6 completed');
  $('progress').value=completed.size;
  $('#cards').innerHTML=labs.map(([asset,title,ttl,desc,description],i)=>
    '<button class="lab-card" data-lab="'+i+'"><span class="lab-top"><img src="./assets/objects/'+asset+'.webp" alt="" width="115" height="115" loading="lazy"><span class="round">'+icon('plus')+'</span></span><strong>'+t(title,ttl)+'</strong><span class="lab-text">'+t(desc,description)+'</span>'+(completed.has(i)?'<span class="done">'+icon('check')+t('Concluído','Completed')+'</span>':'')+'</button>'
  ).join('');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-lab]');if(b)openLab(Number(b.dataset.lab));
});
function openLab(index){
  const [,title,ttl]=labs[index];
  modal('lab',t('Laboratório • Dados simulados','Lab • Simulated data'),t(title,ttl),
    '<div id="exercise"></div><div id="feedback" aria-live="polite"></div><div id="actions"></div>');
  const panel=$('#exercise'), result=$('#feedback'),actions=$('#actions');
  let finished=false;
  function verdict(ok,yes,no){
    if(finished)return;
    result.className=ok?'correct':'try';
    result.textContent=(ok?t('Correto. ','Correct. '):'')+(ok?yes:no);
    if(ok){
      finished=true;completed.add(index);save('labs',Array.from(completed).join(','));renderLabs();
      $$('button,input:not([type=file])',panel).forEach(b=>b.disabled=true);
      actions.innerHTML='<button class="secondary">'+t('Refazer','Try again')+'</button><button class="primary">'+(completed.size===6?t('Ver painel SOC','Open SOC dashboard'):t('Próximo laboratório','Next lab'))+'</button>';
      $('.secondary',actions).onclick=()=>openLab(index);
      $('.primary',actions).onclick=()=>{
        if(completed.size===6)return go('soc');
        const next=Array.from({length:6},(_,i)=>(index+i+1)%6).find(i=>!completed.has(i));
        openLab(next);
      };
      $('.primary',actions).focus({preventScroll:true});
    }
    if(result.getBoundingClientRect().bottom>Math.min(innerHeight,dialog.getBoundingClientRect().bottom)-48)
      result.scrollIntoView({block:'center',behavior:'instant'});
  }
  function choices(label,names,callback,style=''){
    const question=document.createElement('p');question.className='question';question.textContent=label;
    const options=document.createElement('div');options.className='choices '+style;
    names.forEach((name,i)=>{
      const b=document.createElement('button');b.textContent=name;
      b.onclick=()=>{
        $$('button',options).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
        callback(i);
      };
      options.append(b)
    });
    panel.append(question,options);
  }
  function check(cb){
    const b=document.createElement('button');b.className='primary';b.textContent=t('Verificar','Check answer');
    b.onclick=cb;actions.append(b);
  }
  function filters(names,draw){
    const bar=document.createElement('div'), output=document.createElement('div');
    bar.className='filters';output.className='data-box';
    names.forEach((name,i)=>{
      const btn=document.createElement('button');btn.textContent=name;
      btn.onclick=()=>{$$('button',bar).forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));output.innerHTML=draw(i)};
      bar.append(btn);
    });
    panel.append(bar,output);bar.firstChild.click();
  }
  if(index===0){
    const logs=[['09:40:04','ana.s',0],['09:40:28','ana.s',0],['09:40:51','ana.s',0],['09:41:13','ana.s',0],['09:41:39','ana.s',0],['09:42:00','ana.s',1],['09:44:32','pedro.m',0],['09:45:00','pedro.m',1]];
    panel.innerHTML='<p>'+t('A regra deste laboratório sinaliza cinco falhas seguidas de um acesso bem-sucedido em até dois minutos.','This lab flags five failures followed by a successful login within two minutes.')+'</p>';
    filters([t('Todos','All'),t('Falhas','Failed'),t('Acessos','Successful')],v=>logs.filter(r=>!v||r[2]===v-1).map(([time,user,ok])=>'<div><time>'+time+'</time><b>'+user+'</b><span class="'+(ok?'good':'warning')+'">'+(ok?t('Acesso','Success'):t('Falha','Failure'))+'</span></div>').join(''));
    choices(t('Qual conta disparou o alerta?','Which account triggered the alert?'),['ana.s','pedro.m',t('Ambas','Both')],i=>verdict(i===0,
      t('Ana teve cinco falhas e um acesso às 09:42. A sequência pede investigação, mas sozinha não confirma uma invasão.','Ana had five failed attempts and a successful login at 09:42. This warrants investigation but does not prove a breach.'),
      t('Confira quantas falhas cada conta acumulou antes de entrar.','Count the failed attempts for each account before sign-in.')));
  }
  if(index===1){
    panel.innerHTML='<p>'+t('O domínio oficial desta empresa fictícia é empresa.example. Marque os três sinais que merecem investigação.','This fictional company uses empresa.example. Mark three details that warrant investigation.')+'</p><div class="message-box"></div>';
    const pieces=[t('De • Suporte <ajuda@externo.example>','From • Support <help@outside.example>'),t('Assunto • Acesso ao painel','Subject • Dashboard access'),t('Bom dia, equipe.','Good morning, team.'),t('Sua conta será apagada em dez minutos.','Your account will be deleted in ten minutes.'),t('Envie sua senha em resposta a esta mensagem.','Reply to this message with your password.')];
    pieces.forEach(s=>{
      const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-pressed','false');
      b.onclick=()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
      $('.message-box',panel).append(b)
    });
    check(()=>verdict($$('button',panel).every((b,i)=>(b.getAttribute('aria-pressed')==='true')===[0,3,4].includes(i)),
      t('O domínio externo, a ameaça de exclusão imediata e o pedido de senha tornam a mensagem suspeita.','The outside domain, urgent threat of deletion and password request make this message suspicious.'),
      t('Compare o remetente com o domínio da empresa. O que a mensagem pede e quanto tempo dá para responder?','Compare the sender with the company domain. What is being requested, and how much time do you get?')));
  }
  if(index===2){
    panel.innerHTML='<p>'+t('Compare a cópia aprovada com a atual e identifique o campo que mudou.','Compare the approved copy with the current one and identify the changed field.')+'</p><div class="data-box"><div><b>'+t('Campo','Field')+'</b><b>'+t('Aprovada','Approved')+'</b><b>'+t('Atual','Current')+'</b></div><div><span>format</span><span>JSON</span><span>JSON</span></div><div><span>retention</span><span>90 d</span><span>30 d</span></div><div><span>backup</span><span>daily</span><span>daily</span></div></div>';
    choices(t('Qual campo foi alterado?','Which field changed?'),['format','retention','backup'],i=>verdict(i===1,
      t('A retenção caiu de 90 para 30 dias. Eu conferiria se a alteração foi aprovada.','Retention dropped from 90 to 30 days. I would check for an approved change.'),
      t('Procure um valor diferente entre as duas colunas.','Look for a value that differs between columns.')));
    const details=document.createElement('details');details.className='file-test';
    details.innerHTML='<summary>'+t('Calcular SHA-256 de arquivos locais','Calculate SHA-256 for local files')+'</summary><p>'+t('Escolha um ou dois arquivos de até 20 MB cada. Eles ficam neste aparelho.','Choose one or two files up to 20 MB each. They stay on this device.')+'</p><input type="file" multiple aria-label="'+t('Arquivos locais','Local files')+'"><output aria-live="polite"></output>';
    panel.append(details);
    let pass=0;
    $('input',details).onchange=async e=>{
      const request=++pass,files=Array.from(e.target.files),out=$('output',details);
      if(!files.length){out.textContent='';return}
      if(files.length>2||files.some(f=>f.size>20000000)){out.textContent=t('Selecione até dois arquivos de no máximo 20 MB cada.','Select up to two files of at most 20 MB each.');return}
      out.textContent=t('Calculando…','Calculating…');
      try{
        const values=await Promise.all(files.map(async f=>{
          const digest=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
          return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
        }));
        if(pass!==request)return;
        const info=files.map((file,i)=>file.name+'\n'+values[i]);
        if(files.length===2)info.push(values[0]===values[1]?t('Hashes iguais','Matching hashes'):t('Hashes diferentes','Different hashes'));
        out.textContent=info.join('\n\n');
      }catch{if(pass===request)out.textContent=t('O cálculo requer Web Crypto em um navegador com HTTPS.','This requires Web Crypto in a browser with HTTPS.')}
    };
  }
  if(index===3){
    panel.innerHTML='<p>'+t('Às 09:42, a conta de Ana registrou um acesso em um aparelho novo após cinco falhas.','At 09:42, Ana’s account registered a login on a new device after five failed attempts.')+'</p>';
    choices(t('Que informação você buscaria primeiro?','What would you check first?'),[t('Se o login bem-sucedido encerrou o alerta','Whether a successful login closed the alert'),t('Se Ana reconhece o dispositivo, por um canal já verificado','Whether Ana recognizes the device, via a known channel')],i=>{
      if(i===0){verdict(false,'',t('Um login bem-sucedido não identifica quem entrou.','A successful login does not tell you who signed in.'));return}
      result.replaceChildren();result.className='';
      panel.innerHTML='<p>'+t('Ana confirmou por outro canal que não reconhece o dispositivo. O procedimento da equipe exige contenção e registro das evidências.','Ana confirmed via a separate channel that she does not recognize the device. Team policy requires containment and evidence recording.')+'</p>';
      choices(t('Qual é sua decisão?','What do you do?'),[t('Revogar a sessão, preservar registros e revisar o segundo fator','Revoke the session, preserve logs and review the second factor'),t('Aguardar outra falha para então abrir o incidente','Wait for another failed login before opening an incident')],j=>verdict(j===0,
        t('Na simulação, a equipe também verifica com Ana se a conta foi recuperada antes de encerrar o caso.','In this simulation, the team also confirms account recovery with Ana before closing the case.'),
        t('Ana já negou o acesso. A política exige contenção.','Ana has already denied the login. The policy calls for containment.')),'vertical')
    },'vertical');
  }
  if(index===4){
    const hosts=['srv-01','srv-02','srv-03'],rows=[[120,60],[820,12],[240,742]];
    panel.innerHTML='<p>'+t('O tráfego abaixo é fictício. Compare os volumes por protocolo durante a janela de backup.','This traffic is simulated. Compare volumes by protocol during the backup window.')+'</p>';
    filters([t('Total','Total'),'HTTPS','DNS'],k=>rows.map(([a,b],j)=>{
      const value=k===0?a+b:k===1?a:b;
      return '<div class="traffic"><span>'+hosts[j]+'</span><span><i style="width:'+value/10+'%"></i></span><b>'+value+' MB</b></div>'
    }).join(''));
    choices(t('Quem enviou mais dados por HTTPS?','Which host sent the most data over HTTPS?'),hosts,i=>verdict(i===1,
      t('Os 820 MB do srv-02 coincidem com a tarefa de backup descrita no segundo relatório.','The 820 MB from srv-02 match the backup job in the second report.'),
      t('Isole o protocolo HTTPS. O total também inclui DNS.','Select HTTPS. The total also includes DNS.')));
  }
  if(index===5){
    panel.innerHTML='<p>'+t('Um perfil de consulta pode ler e exportar relatórios. Nenhuma outra permissão está autorizada.','A reporting role may read and export reports. All other permissions must be disabled.')+'</p><div class="permissions"></div>';
    [t('Ler relatórios','Read reports'),t('Editar registros','Edit records'),t('Exportar relatórios','Export reports'),t('Gerenciar usuários','Manage users')].forEach((s,i)=>{
      $('.permissions',panel).insertAdjacentHTML('beforeend','<label><input type="checkbox" '+(i!==2?'checked':'')+'>'+s+'</label>');
    });
    check(()=>verdict($$('input',panel).every((el,i)=>el.checked===(i===0||i===2)),
      t('O perfil tem exatamente os dois acessos permitidos pela política.','The role has exactly the two permissions allowed by policy.'),
      t('Deixe marcadas somente as ações que o perfil pode executar.','Enable only the actions allowed for this role.')));
  }
}
