'use strict';
const series=[73,90,78,96,74,129,90,88,75,46,58,42,49,30,23,19,33,24,37,45,60,81,107,168];
let period=24,selected=0;
const ranges=$$('#ranges button');
const formatHour=i=>String((i+10)%24).padStart(2,'0')+':00';
ranges.forEach(b=>b.onclick=()=>{period=parseInt(b.textContent,10);drawSoc()});
function drawSoc(){
  ranges.forEach(b=>b.setAttribute('aria-pressed',String(parseInt(b.textContent,10)===period)));
  const events=[
    ['09:42','ana.s',t('Dispositivo novo','New device'),t('Prioridade alta','High priority'),t('Cinco falhas em dois minutos e um acesso por um aparelho desconhecido. Eu confirmaria com Ana se foi ela quem entrou.','Five failures in two minutes, then a login on an unfamiliar device. I would check whether Ana signed in.'),0],
    ['09:45','pedro.m',t('Acesso após uma falha','Login after one failure'),t('Prioridade baixa','Low priority'),t('Pedro entrou na segunda tentativa pelo aparelho habitual. A sequência não atingiu o limite de cinco falhas do laboratório.','Pedro signed in on the second attempt using his usual device. The sequence did not reach the five-failure threshold in the lab.')],
    ['09:51','servico.backup',t('Pico de tráfego','Traffic spike'),t('Atividade prevista','Expected activity'),t('O destino e o volume de 820 MB correspondem ao registro da tarefa de backup. A equipe encerrou o caso.','The destination and 820 MB volume match the backup job log. The team closed the case.'),1],
    ['02:10','joao.r',t('Duas falhas fora do horário','Two after-hours failures'),t('Em análise','Under review'),t('Não houve acesso depois das falhas. Eu verificaria se João estava de plantão antes de classificar o evento.','No successful login followed the failures. I would check whether João was on call before classifying the event.')],
    ['18:16','lara.p',t('Acesso habitual','Routine login'),t('Atividade prevista','Expected activity'),t('A origem, o horário e o dispositivo coincidem com o histórico de Lara na simulação.','Time, location and device match Lara’s simulated activity history.')]
  ].filter(([time])=>(Number(time.slice(0,2))+14)%24>=24-period);
  if(!events[selected])selected=0;
  const counts=series.slice(-period), sum=counts.reduce((a,b)=>a+b,0);
  const format=n=>n.toLocaleString(t('pt-BR','en-US'));
  const ix=i=>i*1000/(period-1);
  const coords=counts.map((v,i)=>ix(i).toFixed(1)+','+(175-v));
  const trace='M'+coords.join(' L');
  const ticks=[0,1,2,3,4,5].map(j=>Math.round(j*(period-1)/5));
  const label=t('Eventos por hora','Events per hour');
  const hour=i=>formatHour(24-period+i);
  const monitor=$('#monitor');
  monitor.innerHTML='<div class="metrics"><div><strong>'+format(sum)+'</strong><span>'+t('Eventos','Events')+'</span></div><div><strong>'+events.length+'</strong><span>'+t('Casos em destaque','Featured cases')+'</span></div><div><strong>'+(period===6?1:2)+'</strong><span>'+t('Para investigar','To investigate')+'</span></div></div>'+
   '<div class="timeline"><div class="label"><h3>'+label+'</h3><output id="hour"></output></div><div class="graph"><svg viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="flood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#158bff" stop-opacity=".54"/><stop offset="1" stop-color="#158bff" stop-opacity=".01"/></linearGradient></defs><path d="'+trace+' L1000,180 L0,180 Z" fill="url(#flood)" stroke="none"/><path d="'+trace+'" stroke="var(--accent)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><i class="marker"></i><input type="range" aria-label="'+label+'" min="0" max="'+(period-1)+'" value="'+(period-1)+'"></div><div class="axis">'+ticks.map(i=>'<span>'+hour(i)+'</span>').join('')+'</div>'+
   '<div class="triage"><div class="events">'+events.map(([time,user,title],i)=>'<button aria-pressed="'+(selected===i)+'"><span>'+time+'</span><b>'+user+'</b><span>'+title+'</span></button>').join('')+'</div><div id="detail" aria-live="polite"></div></div></div>';
  const input=$('.graph input');
  function cursor(value){
    const pos=Math.max(0,Math.min(period-1,Math.round(value)));
    const valueText=hour(pos)+' · '+counts[pos]+' '+t('eventos','events');
    input.value=pos;input.setAttribute('aria-valuetext',valueText);
    $('.marker').style.left=ix(pos)/10+'%';$('.marker').style.bottom=(5+counts[pos])/1.8+'%';
    $('#hour').textContent=valueText
  }
  input.oninput=()=>cursor(Number(input.value));
  input.onpointermove=e=>{
    if(e.pointerType!=='mouse'||e.buttons)return;
    cursor((e.clientX-input.getBoundingClientRect().left)*(period-1)/input.clientWidth);
  };
  function inspect(i){
    selected=i;
    const [time,user,,status,desc,caseNo]=events[i];
    $$('.events button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    cursor((Number(time.slice(0,2))+14)%24-24+period);
    $('#detail').innerHTML='<div class="mono '+([0,3].includes(i)?'warning':'good')+'">'+status+'</div><h3>'+user+'</h3><p>'+desc+'</p>'+(caseNo==null?'':'<button class="text-link">'+t('Ler relatório','Read report')+' IR–0'+(caseNo+1)+'</button>');
    if(caseNo!=null)$('#detail button').onclick=()=>report(caseNo);
  }
  $$('.events button').forEach((b,i)=>b.onclick=()=>inspect(i));
  inspect(selected);
  const reports=[
    [t('Acesso em dispositivo novo','Login on a new device'),'09:42',
      t('Entre 09:40 e 09:42, cinco tentativas de acesso falharam para ana.s. Na sequência, um aparelho novo entrou na conta.','Between 09:40 and 09:42, five login attempts failed for ana.s. A new device then signed in.'),
      t('A troca de aparelho explicaria parte do comportamento. Para distinguir essa hipótese de um acesso indevido, procurei a titular por outro canal.','A device change could explain the behavior. To distinguish that scenario from an unauthorized login, I reached the account holder through another channel.'),
      t('Ana não reconheceu o acesso. Na simulação, a equipe revogou a sessão e revisou o segundo fator. Ainda é preciso analisar as ações da sessão e confirmar com Ana que ela recuperou a conta.','Ana did not recognize the login. In this simulation the team revoked the session and reviewed the second factor. Reviewing activity and confirming recovery with Ana are still pending.')],
    [t('Pico de tráfego no backup','Backup traffic spike'),'09:51',
      t('O servidor srv-02 enviou 820 MB por HTTPS ao destino interno 192.0.2.20 entre 09:51 e 09:56. A conta servico.backup entrou no início desse intervalo.','Between 09:51 and 09:56, srv-02 sent 820 MB over HTTPS to internal destination 192.0.2.20. The service account signed in at the start of that interval.'),
      t('O horário coincidia com a janela de backup. Para testar a hipótese de uma cópia agendada, comparei o destino e o volume com o registro da tarefa.','The time matched the backup window. To test whether it was a scheduled copy, I checked the destination and volume against the job log.'),
      t('Os dois valores conferiam. Encerrei o evento como atividade prevista. Se o destino fosse outro, manteria a investigação aberta.','Both values matched. I closed the event as expected activity. A different destination would have warranted further review.')]
  ];
  $('#cases').innerHTML=reports.map(([title,time],i)=>'<button><span class="mono">IR–0'+(i+1)+' / '+time+'</span><strong>'+title+'</strong><span class="round">'+icon('plus')+'</span></button>').join('');
  function report(i){
    const [title,time,...parts]=reports[i];
    modal('report',t('Simulação','Simulation')+' • IR–0'+(i+1)+' / '+time,title,parts.map((s,j)=>'<h3>'+[t('Evidências','Evidence'),t('Hipótese','Hypothesis'),t('Decisão','Decision')][j]+'</h3><p>'+s+'</p>').join(''));
  }
  $$('#cases button').forEach((b,i)=>b.onclick=()=>report(i))
}
